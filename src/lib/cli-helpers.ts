import child_process from "child_process";

import { TerminatingWarning } from "./errors";

export async function assertConfirmation(
  //  Commander JS uses 'any' for options, so disable the warning.
  //  eslint-disable-next-line  @typescript-eslint/no-explicit-any
  options: any,
  confirmationFlag: string,
  message: string,
) {
  //  If the user has provided the required confirmation option, we can return
  //  safely.
  if (options[confirmationFlag] === true) {
    return;
  }

  //  The user has not provided the required confirmation flag, so we must warn
  //  and fail.
  throw new TerminatingWarning(message);
}

//  Inherit stdio so long-running commands show their progress as it happens,
//  rather than all at once when they finish.
export async function execCommand(command: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const child = child_process.spawn(command, {
      shell: true,
      stdio: "inherit",
    });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new TerminatingWarning(`Command exited with code ${code}`));
      }
    });
  });
}
