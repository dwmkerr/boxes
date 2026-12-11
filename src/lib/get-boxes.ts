import dbg from "debug";
import {
  EC2Client,
  DescribeInstancesCommand,
  Instance,
} from "@aws-sdk/client-ec2";
import { Box, awsStateToBoxState } from "../box";
import { TerminatingWarning } from "./errors";
import { getConfiguration, BoxesConfiguration } from "./configuration";
import { tagsAsObject } from "./aws-helpers";
import { tagNames } from "./constants";
const debug = dbg("boxes");

/**
 * Get unique regions to query from configuration.
 * Returns regions from per-box config plus the default AWS region.
 */
export function getRegionsToQuery(config: BoxesConfiguration): string[] {
  const regions = new Set<string>();

  // Add default AWS region if set
  if (config.aws?.region) {
    regions.add(config.aws.region);
  }

  // Add per-box regions
  if (config.boxes) {
    for (const boxConfig of Object.values(config.boxes)) {
      if (boxConfig.region) {
        regions.add(boxConfig.region);
      }
    }
  }

  return Array.from(regions);
}

/**
 * Query a single region for boxes.
 */
async function getBoxesInRegion(
  awsConfig: BoxesConfiguration["aws"],
  region?: string,
): Promise<Box[]> {
  const clientConfig = {
    ...awsConfig,
    ...(region && { region }),
  };
  const client = new EC2Client(clientConfig);
  const queryRegion = region || awsConfig?.region || "default";

  debug(
    `preparing to describe instances with '${tagNames.boxId}' tags in region ${queryRegion}...`,
  );
  const instancesResponse = await client.send(
    new DescribeInstancesCommand({
      Filters: [
        {
          Name: `tag:${tagNames.boxId}`,
          Values: ["*"],
        },
      ],
    }),
  );

  if (!instancesResponse || !instancesResponse.Reservations) {
    throw new TerminatingWarning(
      `Failed to query AWS for boxes/reservations in region ${queryRegion}`,
    );
  }
  debug(`...described successfully in region ${queryRegion}`);

  // Filter down to instances which have a state.
  const instances = instancesResponse.Reservations.flatMap((r) => {
    return r.Instances;
  }).filter((instance): instance is Instance => instance !== undefined);

  // Filter out terminated boxes
  const validInstances = instances.filter(
    (i) => i?.State?.Name !== "terminated",
  );

  const boxes = validInstances.map((i): Box => {
    const tags = tagsAsObject(i?.Tags);
    return {
      boxId: tags[tagNames.boxId],
      instanceId: i?.InstanceId,
      name: tags?.["Name"],
      state: awsStateToBoxState(i?.State?.Name),
      hasArchivedVolumes: tags.hasOwnProperty(tagNames.volumeArchives),
      instance: i,
      region,
    };
  });
  debug(`found ${boxes.length} boxes in region ${queryRegion}`);

  return boxes;
}

export async function getBoxes(): Promise<Box[]> {
  const config = await getConfiguration();
  const { aws: awsConfig } = config;

  const regions = getRegionsToQuery(config);

  // If no regions configured, query with default AWS config
  if (regions.length === 0) {
    return getBoxesInRegion(awsConfig);
  }

  // Query all configured regions in parallel
  debug(`querying ${regions.length} region(s): ${regions.join(", ")}`);
  const boxesPerRegion = await Promise.all(
    regions.map((region) => getBoxesInRegion(awsConfig, region)),
  );

  // Flatten results
  const allBoxes = boxesPerRegion.flat();
  debug(`found ${allBoxes.length} total boxes across all regions`);

  return allBoxes;
}
