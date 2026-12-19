# Changelog

## [0.3.1](https://github.com/dwmkerr/boxes/compare/v0.3.0...v0.3.1) (2026-12-19)


### Bug Fixes

* read the config file that was found, not always ./boxes.json ([#32](https://github.com/dwmkerr/boxes/issues/32)) ([80559b1](https://github.com/dwmkerr/boxes/commit/80559b1ebb1fa10d2412bca5bdb948e55332af07))
* stream run --exec output and fail when the command fails ([#35](https://github.com/dwmkerr/boxes/issues/35)) ([929ec20](https://github.com/dwmkerr/boxes/commit/929ec2016abd165a8c7ff92d66e0755ce50d1340))

## [0.3.0](https://github.com/dwmkerr/boxes/compare/v0.2.0...v0.3.0) (2026-01-05)


### Features

* 'costs' command shows boxes costs ([#12](https://github.com/dwmkerr/boxes/issues/12)) ([ae40a1d](https://github.com/dwmkerr/boxes/commit/ae40a1d494fd660073ca1a0265317efaf4db6b4d))
* add aws region to config, add 'config' command ([5cfd11b](https://github.com/dwmkerr/boxes/commit/5cfd11b03957a49a6aad43abcf38626d48cb06e3))
* add delete command ([#30](https://github.com/dwmkerr/boxes/issues/30)) ([f50289f](https://github.com/dwmkerr/boxes/commit/f50289f4b7ff02bb16a4389b5e533e2f60f5348b))
* archive volumes config ([#22](https://github.com/dwmkerr/boxes/issues/22)) ([7ecd3e0](https://github.com/dwmkerr/boxes/commit/7ecd3e07686855f243aa3dd90541c4045d504586))
* archive volumes debug commands ([2d699a2](https://github.com/dwmkerr/boxes/commit/2d699a20a42aaa9b6bd78c6a1b1275de76330f64))
* archive volumes option ([#19](https://github.com/dwmkerr/boxes/issues/19)) ([19a6bfe](https://github.com/dwmkerr/boxes/commit/19a6bfefcff3a665a594d43250908f92747899cf))
* better error handling for connectivity issues ([b7eb373](https://github.com/dwmkerr/boxes/commit/b7eb373e4e7655d715678b8de841e208ca946a42))
* boxes run ([#23](https://github.com/dwmkerr/boxes/issues/23)) ([1b8ff65](https://github.com/dwmkerr/boxes/commit/1b8ff6502c9f6d3facd0b95b88ae6ab4b9dc7a3e))
* enable 'costs' command ([#14](https://github.com/dwmkerr/boxes/issues/14)) ([cbd5d6f](https://github.com/dwmkerr/boxes/commit/cbd5d6f3b457cd09af2e7cf4f6533ef8d2e58a87))
* enable 'region' on import as well as box id ([#25](https://github.com/dwmkerr/boxes/issues/25)) ([5194c17](https://github.com/dwmkerr/boxes/commit/5194c17a2366b1eafdee94c4bc0bc41b46d8adb3))
* get boxes costs ([#10](https://github.com/dwmkerr/boxes/issues/10)) ([8c7821f](https://github.com/dwmkerr/boxes/commit/8c7821f7690f62e773fed81f74c411f1d6a252b2))
* **import:** import aws instance and tag as box ([#21](https://github.com/dwmkerr/boxes/issues/21)) ([edd2cbc](https://github.com/dwmkerr/boxes/commit/edd2cbccd5ca5c9c88b96b5ed800c2ba446842ca))
* region migration docs and CI updates ([#27](https://github.com/dwmkerr/boxes/issues/27)) ([c7404f7](https://github.com/dwmkerr/boxes/commit/c7404f75a47142d05c2e2faf977192c07e2f808f))
* restore archived volumes ([#20](https://github.com/dwmkerr/boxes/issues/20)) ([70431cc](https://github.com/dwmkerr/boxes/commit/70431cc773e9be3b10b09f2413b21ac64c78fdd1))
* show available commands in boxes list output ([#26](https://github.com/dwmkerr/boxes/issues/26)) ([15b8992](https://github.com/dwmkerr/boxes/commit/15b89920fe21b38677d80c78b82dfcf191d9e14e))
* show available commands in boxes list output ([#29](https://github.com/dwmkerr/boxes/issues/29)) ([4d677cb](https://github.com/dwmkerr/boxes/commit/4d677cb12f4c69e97e25c1757f6de927657171ab))


### Bug Fixes

* codecov report for main ([74f3269](https://github.com/dwmkerr/boxes/commit/74f32693f1740f55ff75c83d9b6f7f959f2a91c8))
* don't override AWS_REGION ([bfb2433](https://github.com/dwmkerr/boxes/commit/bfb2433da490b1002e0c36fe611eea5fa27c6989))

## [0.2.0](https://github.com/dwmkerr/boxes/compare/v0.1.0...v0.2.0) (2023-11-10)


### Features

* connect open parameter ([#7](https://github.com/dwmkerr/boxes/issues/7)) ([373cc2b](https://github.com/dwmkerr/boxes/commit/373cc2b4762289b927671108cfa69e83a98caf45))
* support "open" parameter for connect ([#5](https://github.com/dwmkerr/boxes/issues/5)) ([1079aa0](https://github.com/dwmkerr/boxes/commit/1079aa02b6012c7415ce502225fb3a4841f04a98))


### Bug Fixes

* remove hard coded aws region/profile ([#9](https://github.com/dwmkerr/boxes/issues/9)) ([79f5bc3](https://github.com/dwmkerr/boxes/commit/79f5bc3e23c2ac3489f7684f7d690e27e93cfef5))

## 0.1.0 (2023-11-08)


### Features

* basic theming, better output for start/stop ([5ba9b12](https://github.com/dwmkerr/boxes/commit/5ba9b1264b149dd4fa539ff462b3f8bef78c0fda))
* list, start, stop boxes ([37c1fbe](https://github.com/dwmkerr/boxes/commit/37c1fbed7e43114fabf5c3343d5a2ac73084e7ec))
* manage any box with a `boxes.boxid` tag ([7e342d9](https://github.com/dwmkerr/boxes/commit/7e342d91e11d8e561a1da840314a96f90fb452b0))


### Miscellaneous Chores

* release 0.1.0 ([edb4560](https://github.com/dwmkerr/boxes/commit/edb4560daf7409c85f3ed519eb6abbf08899857a))
