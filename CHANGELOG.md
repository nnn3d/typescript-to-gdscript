## [0.2.1](https://github.com/nnn3d/typescript-to-gdscript/compare/v0.2.0...v0.2.1) (2026-12-19)

### Bug Fixes

* **converter:** reject dynamic inner-class native enum access ([8aaeb65](https://github.com/nnn3d/typescript-to-gdscript/commit/8aaeb657b542a736826686663570c69f82e323b9))
* **typings:** emit public enum names and retain signal and gdscript enums ([123d384](https://github.com/nnn3d/typescript-to-gdscript/commit/123d384e6b6889e8e6e7ca2d3345b4195cc944e1))
## [0.2.0](https://github.com/nnn3d/typescript-to-gdscript/compare/v0.1.15...v0.2.0) (2026-12-18)

### ⚠ BREAKING CHANGES

* **typings:** native engine APIs now preserve enum types. Regenerate
custom Godot typings to use the new enum declarations and instance statics.

### Features

* **config:** add gdSubdir layout to write each .gd next to its script ([f83c699](https://github.com/nnn3d/typescript-to-gdscript/commit/f83c69961c09e255ec7f023041f49484b8ac43a5))
* **typings:** make WeakRef generic over the object it references ([3d3a880](https://github.com/nnn3d/typescript-to-gdscript/commit/3d3a88080e97491bf930d894c9624c238e51ff86))
* **typings:** target godot 4.8 and expose native enum types ([4da7c32](https://github.com/nnn3d/typescript-to-gdscript/commit/4da7c32a8bb1b08d0b825068c9119d5632db6fd5))

### Bug Fixes

* **ts-to-gd:** reject optional element access instead of dropping it silently ([01fefe6](https://github.com/nnn3d/typescript-to-gdscript/commit/01fefe6b67fbdde58217fd1a0bdb8742ceab73e9))
* **typings:** type element reads that may find nothing as nullable ([bad86ca](https://github.com/nnn3d/typescript-to-gdscript/commit/bad86ca238619e3bc4423303caf6af36e3ef0dd3))
## [0.1.15](https://github.com/nnn3d/typescript-to-gdscript/compare/v0.1.14...v0.1.15) (2026-11-29)

### Features

* **ts-to-gd:** erase declare statements and reject code in files without a script class ([54774bb](https://github.com/nnn3d/typescript-to-gdscript/commit/54774bba21a3f4bfc7d2b817045b9e5d18ac694b))
* **ts-to-gd:** report callbacks that take fewer arguments than they are called with ([75eb918](https://github.com/nnn3d/typescript-to-gdscript/commit/75eb918c93477176a0ddfc5170027ee357b3cbae))

### Bug Fixes

* **gd-to-ts:** stop typing untyped fields as null or never and variant as any ([002f462](https://github.com/nnn3d/typescript-to-gdscript/commit/002f462f903d3fdb0fb5d0c42cc590f28b9aab04))
* **gd-to-ts:** type getset variables by their getter and keep inner-class constructors ([dc19e08](https://github.com/nnn3d/typescript-to-gdscript/commit/dc19e0893ba5e9582b103042f25c0866cf55b516))
* **ts-to-gd:** group template literals and type optional fields like T | null ([da3a8db](https://github.com/nnn3d/typescript-to-gdscript/commit/da3a8db85ca202518ca046c86626eb944a56128b))
* **typings:** declare generic script classes and their namespace types ([fa8f5f3](https://github.com/nnn3d/typescript-to-gdscript/commit/fa8f5f3eefdd6ed20e5a9ad96555526a612d0ab6))
* **typings:** guard dictionary methods by this instead of hiding their names on godot objects ([9f1dd1e](https://github.com/nnn3d/typescript-to-gdscript/commit/9f1dd1e2a743879361a16bdb0eb17177a49edb7e))
* **typings:** let an untyped dictionary hold any keys ([9cae3e9](https://github.com/nnn3d/typescript-to-gdscript/commit/9cae3e933135062aa2efb181a922fe23e3a7dbd5))
## [0.1.14](https://github.com/nnn3d/typescript-to-gdscript/compare/v0.1.13...v0.1.14) (2026-11-25)

### Features

* **cli:** ship SYNTAX.md for AI agents and link it from AGENTS.md in init ([a02df5b](https://github.com/nnn3d/typescript-to-gdscript/commit/a02df5bfa5df3da062651a10f2b8fe267302be47))

### Bug Fixes

* **ts-to-gd:** stop converting loops, class members and optional fields to something else ([dda35a7](https://github.com/nnn3d/typescript-to-gdscript/commit/dda35a7dc22de03e7e73c7b3c0c35fc3d5062dd6))
## [0.1.13](https://github.com/nnn3d/typescript-to-gdscript/compare/v0.1.12...v0.1.13) (2026-11-05)

### Bug Fixes

* build dist in prepare so installs from a git url work ([f893334](https://github.com/nnn3d/typescript-to-gdscript/commit/f893334350aedb4455fd1f0a6edd020ce8971b16))
* **gd-to-ts:** emit a one-line lambda assignment body as a statement ([3244430](https://github.com/nnn3d/typescript-to-gdscript/commit/32444306122a99b1a334030f710d00f43155f41e))
* **gd-to-ts:** keep signal argument names as tuple labels ([bdfe3a7](https://github.com/nnn3d/typescript-to-gdscript/commit/bdfe3a7f9a6081c4b2039cff19af61745f3566f3))
* **gd-to-ts:** name the godot type in an explicit-convert cast ([54cb5c5](https://github.com/nnn3d/typescript-to-gdscript/commit/54cb5c532db4f36834bc30d5b984d80de54eb143))
* limit the typescript peer range to 5.x ([a700f1e](https://github.com/nnn3d/typescript-to-gdscript/commit/a700f1e6f531ff1997b6fb2d4c7be668a93b02d0))
* **ts-to-gd:** emit every gd.match case whole or report it ([f2e9a49](https://github.com/nnn3d/typescript-to-gdscript/commit/f2e9a49c5993dd55f266c0204e3a81af076a6167))
* **ts-to-gd:** reject object literal members a dictionary cannot hold ([2ab2ea3](https://github.com/nnn3d/typescript-to-gdscript/commit/2ab2ea3e57b5ccfa4a822bc12d2ba84ce26fc10c))
* **typings:** declare ArrayConstructor's prototype so instanceof narrows ([a39ccf5](https://github.com/nnn3d/typescript-to-gdscript/commit/a39ccf54bba788438e48052765a31ce13ae2e5cf))
* **typings:** type get_parent() only from the current scene ([4fc1d00](https://github.com/nnn3d/typescript-to-gdscript/commit/4fc1d0046c0edccc539d2504c776944aff4ff6b9))
## [0.1.12](https://github.com/nnn3d/typescript-to-gdscript/compare/v0.1.11...v0.1.12) (2026-10-17)

### Features

* **typings:** ship addon typings as emitted declarations instead of converted sources ([3b434d0](https://github.com/nnn3d/typescript-to-gdscript/commit/3b434d0f9f408b47324d75b53410762a41af8dac))

### Bug Fixes

* **converter:** emit Array[T] for Array<T> annotations ([5a077ce](https://github.com/nnn3d/typescript-to-gdscript/commit/5a077ce65fafae8ceb3a0dc203a3489cc91c323e))
* **gd-to-ts:** qualify a class-member script receiver of new() ([2d53638](https://github.com/nnn3d/typescript-to-gdscript/commit/2d53638f8be68ca56facf353b52c6421c63221cf))
* generate typings before converting in convert and watch ([8b5ce44](https://github.com/nnn3d/typescript-to-gdscript/commit/8b5ce441447ffcc81f460230e882a9a7c309f7d2))
* **typings:** type a .tres with a script as that script's class ([537ea47](https://github.com/nnn3d/typescript-to-gdscript/commit/537ea47115175261b2299cd68da01a42585ae16d))
## [0.1.11](https://github.com/nnn3d/typescript-to-gdscript/compare/v0.1.10...v0.1.11) (2026-10-01)

### Features

* **ts-to-gd:** type string and boolean literal types as their base type ([7c21336](https://github.com/nnn3d/typescript-to-gdscript/commit/7c213360f433b0a95f9603c682749f1bdc304960))

### Bug Fixes

* **godot-validate:** compile converted scripts instead of starting the project ([5f5fec6](https://github.com/nnn3d/typescript-to-gdscript/commit/5f5fec66b95c8fcb941de113535d4305f7ed9a79))
* **typings:** key script typings by the res path convert writes ([d5942df](https://github.com/nnn3d/typescript-to-gdscript/commit/d5942df8f9ecf3aa9c61be3640f0175e554e6a08))
## [0.1.10](https://github.com/nnn3d/typescript-to-gdscript/compare/v0.1.9...v0.1.10) (2026-09-30)

### ⚠ BREAKING CHANGES

* **typings:** a gd.signal() that is emitted with arguments needs its argument
tuple, e.g. gd.signal<[amount: int]>(); gd.signal<unknown[]>() keeps any arguments.

### Features

* **browser:** convert a single file from in-memory typings ([667d13d](https://github.com/nnn3d/typescript-to-gdscript/commit/667d13de7f982571fa0a53e60f939f9c8fa4e928))
* **cli:** write bundler module resolution in the init tsconfig ([ef84c21](https://github.com/nnn3d/typescript-to-gdscript/commit/ef84c213dcced50b4258edab1d0934ceaeb285ce))
* **site:** add the docs site and the playground ([833a1d0](https://github.com/nnn3d/typescript-to-gdscript/commit/833a1d07e53c447ed6580ca6fc407abf760cd305))
* **site:** describe guide pages by their first paragraph ([239313e](https://github.com/nnn3d/typescript-to-gdscript/commit/239313e012b02496a1eecd282de58ed9d395c246))
* **site:** open the github link in a new tab ([3fced5f](https://github.com/nnn3d/typescript-to-gdscript/commit/3fced5f9de0a5e247f47f7ca0f4a27f1eac381ee))
* **site:** title and colour typescript and gdscript code blocks ([e6efd87](https://github.com/nnn3d/typescript-to-gdscript/commit/e6efd8787808b7ab6fcf15a99dfa6cf4916c3a30))
* **typings:** accept explicit key and value types in gd.dict ([4166c73](https://github.com/nnn3d/typescript-to-gdscript/commit/4166c7320e27572afafd0e8358ae3354e5491fe4))
* **typings:** make gd.signal() without a type argument take no arguments ([e2a09c1](https://github.com/nnn3d/typescript-to-gdscript/commit/e2a09c13e52fc3de135ec6a308cc1b4c2f4f6b60))
* **typings:** type the result of awaiting a signal ([028d79c](https://github.com/nnn3d/typescript-to-gdscript/commit/028d79c35dc634bf934a2a57abfc1fbffadae0af))

### Bug Fixes

* **cli:** find godot in watch the same way as convert ([bb12c6f](https://github.com/nnn3d/typescript-to-gdscript/commit/bb12c6fb4856b19febe0b878c0812af7421b293c))
* **cli:** point init messages to the docs site ([89ff36d](https://github.com/nnn3d/typescript-to-gdscript/commit/89ff36d983dd1ee42483daff59c600dcef9cb683))
* **cli:** suggest npx in the init next steps ([89c7f69](https://github.com/nnn3d/typescript-to-gdscript/commit/89c7f6983409bd30880611467ce96ff1146f229a))
* **site:** fit the playground to the window height ([090ee59](https://github.com/nnn3d/typescript-to-gdscript/commit/090ee59addfd04bbac3ca2bad743f907b3058725))
* **ts-to-gd:** drop the type of a nullable value type ([998d0dd](https://github.com/nnn3d/typescript-to-gdscript/commit/998d0dd0a8d800a8f49e405b0442a3d9632ab756))
* **ts-to-gd:** reject the in operator on arrays ([20ad4f3](https://github.com/nnn3d/typescript-to-gdscript/commit/20ad4f3651076933ca941fc566040aa92c93dca2))
* **typings:** let typescript infer async return types ([b3939dc](https://github.com/nnn3d/typescript-to-gdscript/commit/b3939dc97a6d99e6d0c73b827a239ff1661f2daf))
## [0.1.9](https://github.com/nnn3d/typescript-to-gdscript/compare/v0.1.7...v0.1.9) (2026-09-30)

### Features

* **ts-to-gd:** support shorthand property assignment ([5e91a07](https://github.com/nnn3d/typescript-to-gdscript/commit/5e91a07dc76f00845a55e8d8b9072026f3292e40))
## [0.1.8](https://github.com/nnn3d/typescript-to-gdscript/compare/v0.1.7...v0.1.8) (2026-09-30)
## [0.1.7](https://github.com/nnn3d/typescript-to-gdscript/compare/v0.1.6...v0.1.7) (2026-09-28)

### Features

* **ts-to-gd:** convert super, dropping or reporting what godot cannot reach ([219688f](https://github.com/nnn3d/typescript-to-gdscript/commit/219688f7f75bab841efa59d3d1444732fceb21f5))
* **ts-to-gd:** reject extends Object in favour of extends GodotObject ([8e85d8d](https://github.com/nnn3d/typescript-to-gdscript/commit/8e85d8d108f4f20c83b552a6e97d775c4a9de57c))
* **typings:** read every godot module's class reference ([ea03945](https://github.com/nnn3d/typescript-to-gdscript/commit/ea03945a2a1c7f3f06f70740d7dbd096ba161da6))
* **typings:** read godot's platform class reference too ([9b781b5](https://github.com/nnn3d/typescript-to-gdscript/commit/9b781b565ff2c9afd613887fe6738f60ceea80c8))
* **typings:** record engine virtual methods in the class registry ([6cb2dc5](https://github.com/nnn3d/typescript-to-gdscript/commit/6cb2dc54fb6caf04dd2ea4593d7073aa7ae60833))

### Bug Fixes

* **checker:** stop requiring a super call in a derived constructor ([ebdb5a0](https://github.com/nnn3d/typescript-to-gdscript/commit/ebdb5a0c1eb9535f208dda59c5aa3d5c9829dacb))
* **gd-to-ts:** emit a function-body const as a local binding ([b10fd1c](https://github.com/nnn3d/typescript-to-gdscript/commit/b10fd1c0ff59727fb6c194864ed70113a0181623))
* **gd-to-ts:** import a base class typescript reports as a likely typo ([7da95e0](https://github.com/nnn3d/typescript-to-gdscript/commit/7da95e018c13237bc8a5ee33affdfad76f90309f))
* **gd-to-ts:** inherit refcounted's members where no extends is written ([b058680](https://github.com/nnn3d/typescript-to-gdscript/commit/b058680d7555de3f796ca50a0d5a63101e8890fa))
* **gd-to-ts:** keep an extends path verbatim ([b0dfd85](https://github.com/nnn3d/typescript-to-gdscript/commit/b0dfd856c3cf1de4a8fec96293349546fbb3d049))
* **gd-to-ts:** keep argument comments out of value positions ([cdd6598](https://github.com/nnn3d/typescript-to-gdscript/commit/cdd65986e786fb56118dac77f7dace702b4506ae))
* **gd-to-ts:** leave a walrus-defaulted parameter untyped ([addc6af](https://github.com/nnn3d/typescript-to-gdscript/commit/addc6af7ffac19bedb4fddcf63d42079dad5e8b1))
* **gd-to-ts:** let a class-keyed dictionary start empty ([d240d88](https://github.com/nnn3d/typescript-to-gdscript/commit/d240d883898169d098abf4b5af45b6cf54780a4c))
* **gd-to-ts:** lift a leading ! over a comparison like not ([7d5487a](https://github.com/nnn3d/typescript-to-gdscript/commit/7d5487a52adc9fc2e2b92dff2aad3e6fd8c0916f))
* **gd-to-ts:** lift a leading not over a not-in comparison ([50bb532](https://github.com/nnn3d/typescript-to-gdscript/commit/50bb53284584ba59ae18879dab33a3270329c094))
* **gd-to-ts:** qualify inherited engine enum values like constants ([0608b28](https://github.com/nnn3d/typescript-to-gdscript/commit/0608b2890c627540d31931ca59b06fe0aec3a01c))
* **gd-to-ts:** read a lua-style dictionary key as a stringname ([d2ea276](https://github.com/nnn3d/typescript-to-gdscript/commit/d2ea276c401bf4c5fa07f2e947436a6dbf9d5e8f))
* **gd-to-ts:** read a type split over lines as one line ([99a1438](https://github.com/nnn3d/typescript-to-gdscript/commit/99a143857e9101effce6805ce230e573da2b2623))
* **gd-to-ts:** read the value past a line continuation or leading comment ([7990cb0](https://github.com/nnn3d/typescript-to-gdscript/commit/7990cb0fcd2498ac770c54379dbe15541f1c0e9d))
* **gd-to-ts:** rewrite an empty parameter default to gd.dict too ([32a9115](https://github.com/nnn3d/typescript-to-gdscript/commit/32a9115c9e6eb8252d5f5607134f0f2dc1245e47))
* **gd-to-ts:** skip line continuations in match pattern lists ([43280cf](https://github.com/nnn3d/typescript-to-gdscript/commit/43280cfb93cdc66cc0f908a4e4ada8600e5d9287))
* **gd-to-ts:** translate the two-word not-in operator ([3dd5971](https://github.com/nnn3d/typescript-to-gdscript/commit/3dd59710934415a6607cda71c621f1644df2e2e4))
* **gd-to-ts:** type an engine class enum as int ([e6a2459](https://github.com/nnn3d/typescript-to-gdscript/commit/e6a2459c1e2f2313f149350449b1abf9605f1072))
* **gd-to-ts:** type an engine enum named through a script class as int ([4914e14](https://github.com/nnn3d/typescript-to-gdscript/commit/4914e140fe76346b27fee747f4cd715c2c6bb91d))
* **gd-to-ts:** type godot's Object as GodotObject ([ee0e9e8](https://github.com/nnn3d/typescript-to-gdscript/commit/ee0e9e85b1f5b9eb26964b75ce87a4dbb65bb1d3))
* **ts-to-gd:** accept a parenthesized increment and keep rejected operators parseable ([f6343ed](https://github.com/nnn3d/typescript-to-gdscript/commit/f6343edfb043689df174d48ed131e3557fdf8c86))
* **ts-to-gd:** drop a super call only when the base is provably an engine class ([f167a2c](https://github.com/nnn3d/typescript-to-gdscript/commit/f167a2cdd7628f8729f93f285a6c9b246ee1c36a))
* **ts-to-gd:** group gd.as and gd.is by their real godot precedence ([08762a6](https://github.com/nnn3d/typescript-to-gdscript/commit/08762a68405500b1ebb04493b89f6e7984f9a6fd))
* **ts-to-gd:** group unary gd.ops results, prefix operators and lambdas ([7dd34a9](https://github.com/nnn3d/typescript-to-gdscript/commit/7dd34a9d2871118e6b662329e42b9d90224822e8))
* **ts-to-gd:** parenthesize gd.as and gd.is in receiver position ([f7784d6](https://github.com/nnn3d/typescript-to-gdscript/commit/f7784d668af474ba96d573661725056d674d40d8))
* **ts-to-gd:** parenthesize infix operands of gd.ops helpers ([dd5f7c7](https://github.com/nnn3d/typescript-to-gdscript/commit/dd5f7c7649b5bdae73758112ca3f2966dd1d94b6))
* **ts-to-gd:** reject constructor parameter properties instead of dropping them ([e2c978e](https://github.com/nnn3d/typescript-to-gdscript/commit/e2c978e0c53b9a30e45ed0164497b94723bce357))
* **ts-to-gd:** report operators godot lacks instead of emitting ?? ([76a0e1e](https://github.com/nnn3d/typescript-to-gdscript/commit/76a0e1e1b1c64cc19b3e2a088463ed1908ba414a))
* **ts-to-gd:** respell object and godotobject in types gd.getset infers ([1cf1fdb](https://github.com/nnn3d/typescript-to-gdscript/commit/1cf1fdb32c5fb9fa0719fb0906696fbf856b61e2))
* **ts-to-gd:** spell the engine's GodotObject as godot's Object ([ed9cf22](https://github.com/nnn3d/typescript-to-gdscript/commit/ed9cf223d7ff30f75944b2a39ccba6f8638d6f08))
* **ts-to-gd:** type a bare export whose type cannot be proven as Variant ([29b2a49](https://github.com/nnn3d/typescript-to-gdscript/commit/29b2a4990701eb166b394c10c976176636fb7f3b))
* **typings:** accept a NodePath value in the node lookup methods ([7161884](https://github.com/nnn3d/typescript-to-gdscript/commit/716188456491c9befe136be872047fbdaebd984a))
* **typings:** give Signal.connect its flags parameter and error return ([b28eb95](https://github.com/nnn3d/typescript-to-gdscript/commit/b28eb955d0ffd7506b6b896c71af894b32295eca))
* **typings:** let gd.as target scalars and abstract classes ([805d338](https://github.com/nnn3d/typescript-to-gdscript/commit/805d338b29ce6d9ace971903f9cb52746e647010))
* **typings:** stop the xml member and signal patterns swallowing tags ([f824c69](https://github.com/nnn3d/typescript-to-gdscript/commit/f824c69b7b38eb0e419334d071cb298c291edf43))
* **typings:** type gd.dict from its destination for every key type ([eb35454](https://github.com/nnn3d/typescript-to-gdscript/commit/eb3545409ec1aa18100ce62378d75baa84b05ff9))
* **typings:** type Node.create_tween as never returning null ([0a84a20](https://github.com/nnn3d/typescript-to-gdscript/commit/0a84a2036a86a911b39feb64463f850e661ea869))

### Reverts

* **test:** let vitest use every core again ([29a0c8d](https://github.com/nnn3d/typescript-to-gdscript/commit/29a0c8d1701d3f6bb98bec2ca82a3283b1b45407))
## [0.1.6](https://github.com/nnn3d/typescript-to-gdscript/compare/v0.1.5...v0.1.6) (2026-09-24)

### Features

* allow to compile external packages ([#3](https://github.com/nnn3d/typescript-to-gdscript/issues/3)) ([7ca8be4](https://github.com/nnn3d/typescript-to-gdscript/commit/7ca8be4aa7050b20ed56b90aa7be8a4ea23e941f))
## [0.1.5](https://github.com/nnn3d/typescript-to-gdscript/compare/v0.1.4...v0.1.5) (2026-09-17)

### Features

* **cache:** reset the manifest in place instead of deleting the cache dir ([ecccf51](https://github.com/nnn3d/typescript-to-gdscript/commit/ecccf515628ecc00d2e84692c46b6b172bcdc068))

### Bug Fixes

* add gd.typeof and keep dotted global enum names ([9a42183](https://github.com/nnn3d/typescript-to-gdscript/commit/9a421830ba0e86867c5181ef997af866008fbf1a))
* **cli:** report the package.json version instead of a hardcoded one ([28b335b](https://github.com/nnn3d/typescript-to-gdscript/commit/28b335be1ae84ae0d06d66fd3d75d456ba2a6fb6))
* **ts-to-gd:** call value-type constructors by name ([12a9a6d](https://github.com/nnn3d/typescript-to-gdscript/commit/12a9a6d8391918e4169499daf11a81e0947d0775))
* **ts-to-gd:** emit only getset types the checker can prove ([ecf821d](https://github.com/nnn3d/typescript-to-gdscript/commit/ecf821d1926a800e755df5f1e8926cfa76cde61d))
* **ts-to-gd:** keep annotations for godot types spelled as ts aliases ([15f3a75](https://github.com/nnn3d/typescript-to-gdscript/commit/15f3a75b035a19f5b40448452dd9c236551ed6ba))
## [0.1.4](https://github.com/nnn3d/typescript-to-gdscript/compare/v0.1.3...v0.1.4) (2026-09-16)

### Features

* **converter:** convert switch to match in both directions ([fc54090](https://github.com/nnn3d/typescript-to-gdscript/commit/fc5409092f9595460ad092c2442b7b932ef1e77f))
* **ts-to-gd:** carry lambda bodies into every position ([943d849](https://github.com/nnn3d/typescript-to-gdscript/commit/943d8498345ad2d54b1248c54beb1cac1cc463e7))
* **ts-to-gd:** report fields that redefine an inherited property ([99d7286](https://github.com/nnn3d/typescript-to-gdscript/commit/99d72868efe057128b88d2540027fb2357ac6855))

### Bug Fixes

* **ts-to-gd:** emit abstract functions without a body ([4b64101](https://github.com/nnn3d/typescript-to-gdscript/commit/4b64101f4cde73254d825090f02a7d266f3a469b))
* **ts-to-gd:** emit own fields bare in match patterns ([ce408d7](https://github.com/nnn3d/typescript-to-gdscript/commit/ce408d77bf48feb55da0099009efe34b83916bd1))
* **ts-to-gd:** resolve own-class members through the class name ([322cf36](https://github.com/nnn3d/typescript-to-gdscript/commit/322cf360f4de78e01d360ad9f35c171f4132547e))
## [0.1.3](https://github.com/nnn3d/typescript-to-gdscript/compare/v0.1.2...v0.1.3) (2026-06-24)

### Features

* **typings:** support `uid://` paths ([d3fb3c7](https://github.com/nnn3d/typescript-to-gdscript/commit/d3fb3c779ba3556c1d63c5f90ffbf709e0bb1720))
* **typings:** use generics in Object methods ([6708cbf](https://github.com/nnn3d/typescript-to-gdscript/commit/6708cbf29d82224a7f76a4b533961ccc5d858eae))

### Bug Fixes

* **gd-to-ts:** fix bare `new()` call convertion and G_ name escape ([2e247ee](https://github.com/nnn3d/typescript-to-gdscript/commit/2e247eee8998b3d6c510ba283e624709b4586d54))
* **gd-to-ts:** fix Dictionary convertion with generics ([85a2397](https://github.com/nnn3d/typescript-to-gdscript/commit/85a239759a3f2ca4d9cf678bfceeedc13cb56c19))
* **gd-to-ts:** fix static funcs and internal class constructor convertion ([3f853a9](https://github.com/nnn3d/typescript-to-gdscript/commit/3f853a914fd4db3b93844ed21deb887c562e6f6c))
* **gd-to-ts:** fix ts reserved vars convertion ([5675bd8](https://github.com/nnn3d/typescript-to-gdscript/commit/5675bd8f157977afed754576c67e41b11e757554))
* **typings:** fix ts path name normalization ([387cbe6](https://github.com/nnn3d/typescript-to-gdscript/commit/387cbe6ef7aaa60143aa9d4fa4475a72058127b8))
## [0.1.2](https://github.com/nnn3d/typescript-to-gdscript/compare/v0.1.1...v0.1.2) (2026-06-21)

### Features

* **typings:** upgrade Godot API typings to 4.7 ([3ec2a6e](https://github.com/nnn3d/typescript-to-gdscript/commit/3ec2a6e2dd2ad385ab9b35df83fe4ac840fd6859))

### Bug Fixes

* **cli:** don't use cache by default on convert ([2c85217](https://github.com/nnn3d/typescript-to-gdscript/commit/2c8521742d5a01a288bf19f78a55cb28da778c94))
* **cli:** fix stale cache on watch ([718c16e](https://github.com/nnn3d/typescript-to-gdscript/commit/718c16e428e2eedb33ecab64078878eb5d007c58))
## [0.1.1](https://github.com/nnn3d/typescript-to-gdscript/compare/v0.1.0...v0.1.1) (2026-06-07)

### Features

* **CI:** add build and test CI ([1ff7f6b](https://github.com/nnn3d/typescript-to-gdscript/commit/1ff7f6bf9927ea64ce1055bd3dc595a2555ad393))
* **docs:** add showcase, update cheat sheet ([211f0e3](https://github.com/nnn3d/typescript-to-gdscript/commit/211f0e334790143de026f89b207836444a5b4d9c))
* **docs:** small cli description fixes ([39d7f7a](https://github.com/nnn3d/typescript-to-gdscript/commit/39d7f7a93024c0df7dde7aacd2604c706959d6a5))

### Bug Fixes

* **ts-to-gd:** don't emit invalid gdscript types ([ba12db2](https://github.com/nnn3d/typescript-to-gdscript/commit/ba12db2e0e72f9e4e0e0c9397b6420e83a6b9f05))
* **vendor:** fix submodule version ([cc32432](https://github.com/nnn3d/typescript-to-gdscript/commit/cc32432901e1dd8609eef5e886004ef70dacb188))

## [0.1.0](https://github.com/nnn3d/typescript-to-gdscript/compare/2b7b1f36ac47f49732ec1ef43af54ab55fc8ba98...v0.1.0) (2026-05-31)

### Features

* **cache:** add cache system ([bc2dee7](https://github.com/nnn3d/typescript-to-gdscript/commit/bc2dee70ae0ce332627cfbf3ebd86b1e59204719))
* **checker:** add full project check ([3e54927](https://github.com/nnn3d/typescript-to-gdscript/commit/3e54927744bbdde6578f1feaffb8546cd951f6c5))
* **cli:** add debug flag to gate info logging ([e9c408f](https://github.com/nnn3d/typescript-to-gdscript/commit/e9c408fafa9fa846ba9b28a9b29de1539ad6520f))
* **cli:** add emit-on-error flag ([a1fca77](https://github.com/nnn3d/typescript-to-gdscript/commit/a1fca7790ad272c1776cf878d5a5a0749e1d9365))
* **cli:** add emit-on-error flag to watch command ([85b9e3b](https://github.com/nnn3d/typescript-to-gdscript/commit/85b9e3bbd0c3774a4d78a350701f84cc6cddd50a))
* **cli:** add godot-validate-on-error flag to lint command ([b893e23](https://github.com/nnn3d/typescript-to-gdscript/commit/b893e2333b0cd1f1d881307487e18a00418eac59))
* **cli:** add init command ([ada715c](https://github.com/nnn3d/typescript-to-gdscript/commit/ada715cac90d614938101dc65b42fa1f0e12c591))
* **cli:** add open-editor command and clean up config ([cc7143e](https://github.com/nnn3d/typescript-to-gdscript/commit/cc7143e57fc90928e006390c0ac4d4ef5f948c98))
* **cli:** expand cli commands ([c82815b](https://github.com/nnn3d/typescript-to-gdscript/commit/c82815bf3f83e08e446b99a1d0468076dcafa068))
* **cli:** improve config and watch handling ([4cb927e](https://github.com/nnn3d/typescript-to-gdscript/commit/4cb927e7461f4d2b3afe578f7a159d1d8a55a0cf))
* **cli:** restrict gdtots for files override ([6254646](https://github.com/nnn3d/typescript-to-gdscript/commit/6254646ad8f899b49f3591d06b7d324f07fc4694))
* **cli:** support full outer gdscript typings generation ([971ea82](https://github.com/nnn3d/typescript-to-gdscript/commit/971ea8254036f6e15d7d06fef98be68af370bd02))
* **converter:** add array add operators ([ff3f2b4](https://github.com/nnn3d/typescript-to-gdscript/commit/ff3f2b4e1e20b5734738209769197c6751f99f30))
* **converter:** add class and enum typings ([f4dd2e3](https://github.com/nnn3d/typescript-to-gdscript/commit/f4dd2e36a4c42f890c21abb319fe8f6414419e6a))
* **converter:** add global const/enum/class system ([3d7c78a](https://github.com/nnn3d/typescript-to-gdscript/commit/3d7c78aefa583cc5c45cc5268e08232dc2e5f59a))
* **converter:** add logical value conversion and error ([c8522cd](https://github.com/nnn3d/typescript-to-gdscript/commit/c8522cddcf24b1aa5ae9e4a86151008f643e1d02))
* **converter:** add more type errors ([cf8422f](https://github.com/nnn3d/typescript-to-gdscript/commit/cf8422f4e43e10a03e5d2066094d74f713b0af2f))
* **converter:** add remainder operators and rename ops constants ([4a15d3e](https://github.com/nnn3d/typescript-to-gdscript/commit/4a15d3e3ba07b0ad3fb16b573b60b5c68ebe9e9d))
* **converter:** add varargs ([3fefc68](https://github.com/nnn3d/typescript-to-gdscript/commit/3fefc68146f21981c7191dd56606b3d0765b3e28))
* **converter:** support gdscript path extends ([7e28a75](https://github.com/nnn3d/typescript-to-gdscript/commit/7e28a751441a07c978962124b218e3f67f155986))
* **converter:** support getters and setters ([9b511e4](https://github.com/nnn3d/typescript-to-gdscript/commit/9b511e447f3bc2a4e9bd96bd941a71b4d3ea1953))
* **converter:** support triple-quote gdscript comments ([307cfef](https://github.com/nnn3d/typescript-to-gdscript/commit/307cfef5be220ee2f2c41dd001b0f6fd89e3e690))
* **converter:** use imports instead of global types ([7ddd520](https://github.com/nnn3d/typescript-to-gdscript/commit/7ddd520d972355a089b831c41f342d37f3b888da))
* **eslint:** add eslint convert plugin and drop old linter ([2cd9ef7](https://github.com/nnn3d/typescript-to-gdscript/commit/2cd9ef760c4d0ec39f68cb32fdf0c1f426bc4090))
* **gd-to-ts:** add explicit convert helper ([83884a4](https://github.com/nnn3d/typescript-to-gdscript/commit/83884a466cc465650a8acdf4a0a50b3ede0d4e46))
* **gd-to-ts:** add extends type helper ([31d7961](https://github.com/nnn3d/typescript-to-gdscript/commit/31d79612fc610311327f60dc8c7bc374cc228a13))
* **gd-to-ts:** add gd operators fix helper ([75a4b01](https://github.com/nnn3d/typescript-to-gdscript/commit/75a4b01d6ff5e08d695736fede032c50fd66dfc0))
* **gd-to-ts:** add gd.is helper ([bdc9b80](https://github.com/nnn3d/typescript-to-gdscript/commit/bdc9b80f5680bf3568dcf6c79381644b969369b6))
* **gd-to-ts:** add gdtots helpers and improve performance ([5643cdc](https://github.com/nnn3d/typescript-to-gdscript/commit/5643cdcee544a804841681d602f124d39ecdd1a0))
* **gd-to-ts:** add more any helpers ([171e8f9](https://github.com/nnn3d/typescript-to-gdscript/commit/171e8f95be71245696beae4ebe4159ade2c796b1))
* **gd-to-ts:** add nullable return helper ([84873d5](https://github.com/nnn3d/typescript-to-gdscript/commit/84873d520fcf44d560259676d8a76a910abd0a47))
* **gd-to-ts:** add Promise for async functions ([6f7c8ec](https://github.com/nnn3d/typescript-to-gdscript/commit/6f7c8ec3c15c55cf5abc0fc606618b5970f19c25))
* **gd-to-ts:** add ready field type helper ([f4934b7](https://github.com/nnn3d/typescript-to-gdscript/commit/f4934b7994625cf27edb7517500eda2a4baed294))
* **gd-to-ts:** add unsafe-any helpers ([fd7af2f](https://github.com/nnn3d/typescript-to-gdscript/commit/fd7af2f49c768f924595d7f7def72f99e7487ae9))
* **gd-to-ts:** add unsafe-any helpers and fixes ([ba9237a](https://github.com/nnn3d/typescript-to-gdscript/commit/ba9237a78f5430ae8ba680031ea44b00d32bb1d9))
* **gd-to-ts:** convert match statements to gd.match ([4fdeb66](https://github.com/nnn3d/typescript-to-gdscript/commit/4fdeb66c82d91afd5d03dd301b4cdc9087e76d10))
* **gd-to-ts:** convert simple matches to switch ([fe5b4f9](https://github.com/nnn3d/typescript-to-gdscript/commit/fe5b4f941f42361947e4c24c39dae705500f0f83))
* **gd-to-ts:** convert unique node access to get_node ([6f7e6b2](https://github.com/nnn3d/typescript-to-gdscript/commit/6f7e6b2a8c66ddd63c19bc7575bbdd6e8c662d66))
* **gd-to-ts:** emit parameterized annotations as decorators ([4b6e180](https://github.com/nnn3d/typescript-to-gdscript/commit/4b6e1803d33a63802775a12cd85b85af0a44fac0))
* **gd-to-ts:** support abstract annotations ([c7a7847](https://github.com/nnn3d/typescript-to-gdscript/commit/c7a7847a234087eade3fff2828921f87a80a1467))
* **gd-to-ts:** support global enums ([5268341](https://github.com/nnn3d/typescript-to-gdscript/commit/526834183fe032aed9bf962492948e5ec21f088c))
* **gd-to-ts:** support standalone annotations ([6c65465](https://github.com/nnn3d/typescript-to-gdscript/commit/6c654652992a6e7374c21178257682139a306653))
* **gd-to-ts:** support warning-ignore decorators ([417b106](https://github.com/nnn3d/typescript-to-gdscript/commit/417b10611f34d1632eef4207b2bb0c5977d47c5f))
* **gd-to-ts:** update nullable helper ([9312852](https://github.com/nnn3d/typescript-to-gdscript/commit/9312852fb44fbe134ad286a0fffbc1fd73d62a66))
* **godot-validate:** add godot CLI validation and regenerate typings ([961f354](https://github.com/nnn3d/typescript-to-gdscript/commit/961f354feffebfd50063443fe43dad2482e3dcff))
* **godot-validate:** filter autoload false-positive errors ([877974b](https://github.com/nnn3d/typescript-to-gdscript/commit/877974be71f9e7df03e5ac6eba5430e116ef8bbf))
* **godot-validate:** filter duplicate class false-positive errors ([28402b2](https://github.com/nnn3d/typescript-to-gdscript/commit/28402b275795496abda9fd38b67b18ec1ca5f597))
* **parser:** add godot-resource parser and regenerate types ([5e80909](https://github.com/nnn3d/typescript-to-gdscript/commit/5e809098fbd86e7e817fc1a1a0fb327d5d19eea3))
* **ts-plugin:** add disableGodotLint option and fixes ([1fa6b8d](https://github.com/nnn3d/typescript-to-gdscript/commit/1fa6b8de18be9b8ccb4390d8804b705432ad01e7))
* **ts-plugin:** add ts plugin ([e5975c3](https://github.com/nnn3d/typescript-to-gdscript/commit/e5975c32d482ec18c8d94d68ddef958e6ce9c5b7))
* **ts-to-gd:** add check for undefined ([5f27e78](https://github.com/nnn3d/typescript-to-gdscript/commit/5f27e78a6e4bc266c64623583015e213140a872d))
* **ts-to-gd:** add gd.eval ([14f5d55](https://github.com/nnn3d/typescript-to-gdscript/commit/14f5d55f5ee7404f98d7de01f892e02d4ee32883))
* **ts-to-gd:** add gd.eval magic comments ([23f84af](https://github.com/nnn3d/typescript-to-gdscript/commit/23f84af54dc69563ae2e7a601ae0aeb7b5a65c00))
* **ts-to-gd:** add in with variant primitives rule ([fb86dfb](https://github.com/nnn3d/typescript-to-gdscript/commit/fb86dfbef901244dd1de3065e0ba88a798241e1a))
* **ts-to-gd:** add promise as value type-error ([a81bf6b](https://github.com/nnn3d/typescript-to-gdscript/commit/a81bf6b69d306781c4da991e51e092f98e9341e6))
* **ts-to-gd:** support inline gd.eval ([eee13ec](https://github.com/nnn3d/typescript-to-gdscript/commit/eee13ecc6fb3574e67cf991aae0cd7abadf35c20))
* **ts-to-gd:** support optional dict field conversion ([7d011e6](https://github.com/nnn3d/typescript-to-gdscript/commit/7d011e62add6d363a6d510f26544dd51426dd141))
* **typings:** add child node typings ([15d5a0a](https://github.com/nnn3d/typescript-to-gdscript/commit/15d5a0adb1c0bbd6193e2fd087bf9676182173c9))
* **typings:** add extended scenes ([01b8dbc](https://github.com/nnn3d/typescript-to-gdscript/commit/01b8dbcfa5c4bdb3719b3c946c81e342c4eea0be))
* **typings:** add generics to dictionary ([c29156a](https://github.com/nnn3d/typescript-to-gdscript/commit/c29156a554183d25aed96763727203f862f98e3a))
* **typings:** add godot class registry and config system ([2b7b1f3](https://github.com/nnn3d/typescript-to-gdscript/commit/2b7b1f36ac47f49732ec1ef43af54ab55fc8ba98))
* **typings:** add godot connections ([004484e](https://github.com/nnn3d/typescript-to-gdscript/commit/004484ed4e83feaa53d8bb006b147da0a2dbd3ab))
* **typings:** add has_node typings ([c923950](https://github.com/nnn3d/typescript-to-gdscript/commit/c92395039e6e657618ea618e8a70d18b1bb2d5b5))
* **typings:** add int and float constructors ([8da859d](https://github.com/nnn3d/typescript-to-gdscript/commit/8da859d0c1860f7ea2b8c6c506c221c3f4374b72))
* **typings:** add multiple godot classes dirs to type generation ([e5a4f76](https://github.com/nnn3d/typescript-to-gdscript/commit/e5a4f76bb58d3ff42963da8570a341c71661e937))
* **typings:** add node group typings ([b671090](https://github.com/nnn3d/typescript-to-gdscript/commit/b6710907817b08a93ff4797937796d46cec7de7c))
* **typings:** add node group typings ([1365c56](https://github.com/nnn3d/typescript-to-gdscript/commit/1365c566c1f8bd52d4ae9b4d5ff5dcad3a31ce17))
* **typings:** add nullable typings ([d06d9ab](https://github.com/nnn3d/typescript-to-gdscript/commit/d06d9abe7656ae47f9afa6ad2549c54dbb957a87))
* **typings:** add root tree types ([ac84844](https://github.com/nnn3d/typescript-to-gdscript/commit/ac84844498c72a448cebef076100977bd091792b))
* **typings:** add scene node typings to watch mode ([6cbbd6c](https://github.com/nnn3d/typescript-to-gdscript/commit/6cbbd6c6951736b04cb45cbeb3a66759865a9162))
* **typings:** add static fields to instance ([e88015c](https://github.com/nnn3d/typescript-to-gdscript/commit/e88015cea7fdda700c85ae091009cc8125b4ef85))
* **typings:** add synthetic aliases for inherited scenes ([0119947](https://github.com/nnn3d/typescript-to-gdscript/commit/011994722bcd9dd60c9639e2bdc6ce0f6d868fa7))
* **typings:** add template string typing and fix scenes ([8087617](https://github.com/nnn3d/typescript-to-gdscript/commit/8087617170f8ba9febe4ce9e8ef2a13d6d4cebd9))
* **typings:** emit value types as interface and constructor ([7d39c04](https://github.com/nnn3d/typescript-to-gdscript/commit/7d39c04f6065cf10d464e2e45c16e4c57af7ffea))
* **typings:** expand godot-docs type generation ([a34263e](https://github.com/nnn3d/typescript-to-gdscript/commit/a34263ea78cd4f10a6f471a1dcdbab82edaa823a))
* **typings:** extend scene typings generation ([53679ea](https://github.com/nnn3d/typescript-to-gdscript/commit/53679ea73173e8dff8c4399eeaf7ab47d668c1c3))
* **typings:** generate godot 4.7 declarations with value types ([65f141a](https://github.com/nnn3d/typescript-to-gdscript/commit/65f141a881c049a1b9040ac6ae3b40ee844d4ea8))
* **typings:** generate godot class declarations from docs ([9d3b42f](https://github.com/nnn3d/typescript-to-gdscript/commit/9d3b42f48f53418baceaf811f9b99935b293f344))
* **typings:** generate synthetic aliases for scriptless scenes ([24ed08c](https://github.com/nnn3d/typescript-to-gdscript/commit/24ed08c1278a3b03361238104b22758497d233bb))
* **typings:** handle nullable nodes in get_node return ([5eaa801](https://github.com/nnn3d/typescript-to-gdscript/commit/5eaa8016d1e8fdcb854a06c2bfb522000803e708))
* **typings:** improve scene and class typings ([d757d37](https://github.com/nnn3d/typescript-to-gdscript/commit/d757d3704f5b180a80185c40a592420c093af16e))
* **typings:** improve scene typings generation ([afe4492](https://github.com/nnn3d/typescript-to-gdscript/commit/afe44921511f8cb067752af163723826cc01d0a3))
* **typings:** improve scene typings generation ([209a102](https://github.com/nnn3d/typescript-to-gdscript/commit/209a1025b325967c7ccc0e21b41d8e2ee1d2bc1a))
* **typings:** infer deep node tree typings ([f2bacbc](https://github.com/nnn3d/typescript-to-gdscript/commit/f2bacbcf14c9da01158f67cdf792c86adbf6747e))
* **typings:** load global function overrides ([6dfd99b](https://github.com/nnn3d/typescript-to-gdscript/commit/6dfd99beb5c6110b39b5f32f8add76edbf3a166f))
* **typings:** resolve embedded scenes in TileSet collections ([ef2215c](https://github.com/nnn3d/typescript-to-gdscript/commit/ef2215ce603cb4e4f902c9df9ce756a0cb83f091))
* **typings:** resolve get_parent for embedded scene nodes ([ba7d080](https://github.com/nnn3d/typescript-to-gdscript/commit/ba7d0800020f0d6070ced15ba9d65732e566f206))
* **typings:** resolve instanced scene node types ([1d443fe](https://github.com/nnn3d/typescript-to-gdscript/commit/1d443fed0163c4366bc165623967029321bdd020))
* **typings:** resolve resource type from gd_resource header ([0c9f58e](https://github.com/nnn3d/typescript-to-gdscript/commit/0c9f58ec04d2992976f9078f92fdbb4f1dc8da74))
* **typings:** resolve signal handler types from scene connections ([08d96fb](https://github.com/nnn3d/typescript-to-gdscript/commit/08d96fbfb577c818a3bca6a0ea310c4256556ec2))
* **typings:** rework typings generation ([1500c98](https://github.com/nnn3d/typescript-to-gdscript/commit/1500c98072dcc03477802e08d090d7360f68396e))
* **typings:** support addon typings ([4b3d654](https://github.com/nnn3d/typescript-to-gdscript/commit/4b3d654c75d31e5c1f15d482a8c0637f7f90b7fb))
* **typings:** support autoloaded scenes ([3fc34e3](https://github.com/nnn3d/typescript-to-gdscript/commit/3fc34e33fa6f9d7b85059636aeb9e41c58426bc0))
* **typings:** support gd.ass for variant types ([1995180](https://github.com/nnn3d/typescript-to-gdscript/commit/19951807b3ea939270e1148ccc11c72e48a605e9))
* **typings:** support inherited scene root types ([c22c0b2](https://github.com/nnn3d/typescript-to-gdscript/commit/c22c0b2b9b39bbef6238c74c2df85f20cd9c523c))
* **typings:** support uid for autoloads ([d985c59](https://github.com/nnn3d/typescript-to-gdscript/commit/d985c59dda4bfb0125f8754f2faac617a460be17))
* **typings:** update global typings generation for external use ([b9d9a29](https://github.com/nnn3d/typescript-to-gdscript/commit/b9d9a29e7e817d4f368b4c2b139c05934cd00cb6))
* **typings:** update watch mode ([e8c6057](https://github.com/nnn3d/typescript-to-gdscript/commit/e8c605711382bf839db5fac59dc2abf798a32acc))

### Bug Fixes

* **cache:** fix watch and cache ([df68ca6](https://github.com/nnn3d/typescript-to-gdscript/commit/df68ca60e012e7d6a030793be257f7f1f6a51910))
* **cli:** fix cli ([2d8d562](https://github.com/nnn3d/typescript-to-gdscript/commit/2d8d5629dbd0d039683d9061136f99ede4db4588))
* **cli:** fix cli ([85244c0](https://github.com/nnn3d/typescript-to-gdscript/commit/85244c0ff368c184e9243141feb8eaa67dc0c157))
* **cli:** fix init ([398debd](https://github.com/nnn3d/typescript-to-gdscript/commit/398debdaa4503be3926f4366bd3fbfa614e5566d))
* **cli:** fix lint ([884117c](https://github.com/nnn3d/typescript-to-gdscript/commit/884117cae49eb805a1d77e81670a17e3d073560c))
* **cli:** fix tests after submodule update ([c78be73](https://github.com/nnn3d/typescript-to-gdscript/commit/c78be73c80635227608be90aff6fbc4bd9977883))
* **cli:** improve gd-to-ts conversion handling ([2adcdd7](https://github.com/nnn3d/typescript-to-gdscript/commit/2adcdd7c4a57bb9aebd8153a948708ecc8720423))
* **converter:** fix addon anonymous class name ([c736bf0](https://github.com/nnn3d/typescript-to-gdscript/commit/c736bf0a5c9f0b38644f82c4038d35c3434a252f))
* **converter:** fix addon anonymous class name ([664749a](https://github.com/nnn3d/typescript-to-gdscript/commit/664749ae13cab21c1430becbdc86474e7c12a762))
* **converter:** fix class level annotations ([57703ff](https://github.com/nnn3d/typescript-to-gdscript/commit/57703fff59b7f27e0644f1ada08cdc3f1fcd04a0))
* **converter:** fix converter ([ab04b75](https://github.com/nnn3d/typescript-to-gdscript/commit/ab04b75618195b786ed6b302d143a6822e965b1c))
* **converter:** fix converter bugs ([ddc69e4](https://github.com/nnn3d/typescript-to-gdscript/commit/ddc69e40f63298f65d77632c29d382f935116a3e))
* **converter:** fix gd.match ([cda8787](https://github.com/nnn3d/typescript-to-gdscript/commit/cda8787290d8a47061fdf2666fb0338d5951d792))
* **converter:** fix optional typings ([1fbc0de](https://github.com/nnn3d/typescript-to-gdscript/commit/1fbc0deab7ee5215ea25d492e7c22e38436b4b78))
* **converter:** fix Promise type ([64eef0b](https://github.com/nnn3d/typescript-to-gdscript/commit/64eef0b28fd3127fdabfb96685a9f3c73562ae61))
* fix prettierignore ([ac81ce9](https://github.com/nnn3d/typescript-to-gdscript/commit/ac81ce90cbfcf4449d1e1326ec8168dcb62c9b87))
* **gd-to-ts:** align comment indentation before parsing ([09ceb31](https://github.com/nnn3d/typescript-to-gdscript/commit/09ceb3144b162a5b15cccbd5a909a8b8d13e2d0d))
* **gd-to-ts:** correct not operator precedence in comparisons ([5660ea7](https://github.com/nnn3d/typescript-to-gdscript/commit/5660ea773b764704a82ac2b5cc838d444303a264))
* **gd-to-ts:** emit static for inner classes and enums ([ce20cc4](https://github.com/nnn3d/typescript-to-gdscript/commit/ce20cc46ec93fdc253b680365696e1e341172dd6))
* **gd-to-ts:** fix explicit convert helper ([cdb509f](https://github.com/nnn3d/typescript-to-gdscript/commit/cdb509ff261db11ae7fabfda39834bfe928d4fda))
* **gd-to-ts:** fix explicit convert helper ([e5b19ff](https://github.com/nnn3d/typescript-to-gdscript/commit/e5b19ff822b7cc46b89a9a47b29c7f3c12b01a18))
* **gd-to-ts:** fix for-in with concatenated nodes ([d4e56a1](https://github.com/nnn3d/typescript-to-gdscript/commit/d4e56a1269a3bfbb62a6693bcd670ef4606bd437))
* **gd-to-ts:** fix operator fix helper ([c710efb](https://github.com/nnn3d/typescript-to-gdscript/commit/c710efbe9c100ac89fbc1dd8ebccb646a7e448ab))
* **gd-to-ts:** fix optional typings ([37524ed](https://github.com/nnn3d/typescript-to-gdscript/commit/37524eda2d8545235a5d991533823734f9599d21))
* **gd-to-ts:** fix tree-sitter parsing ([2776087](https://github.com/nnn3d/typescript-to-gdscript/commit/27760877a5db78311fd7ac3c617362940a4e9b9e))
* **gd-to-ts:** fix triple-quote comment ([82f2778](https://github.com/nnn3d/typescript-to-gdscript/commit/82f277823af9e4d605bdb59f969fb325808da8c5))
* **gd-to-ts:** fix ts ops helper ([da1f9e4](https://github.com/nnn3d/typescript-to-gdscript/commit/da1f9e4e9790dbe5eee37fd58576b49eea355804))
* **gd-to-ts:** fix unknown type handling ([7dba509](https://github.com/nnn3d/typescript-to-gdscript/commit/7dba50987970d7a7a333fc5820c2a83abf4e9824))
* **gd-to-ts:** improve operators handling ([08b9d01](https://github.com/nnn3d/typescript-to-gdscript/commit/08b9d0110064e32d3ffda8bc6f5f8b3d473b8ba3))
* **gd-to-ts:** preserve member declaration order ([ad76504](https://github.com/nnn3d/typescript-to-gdscript/commit/ad76504c9ee1aaeaa9d0cc832d0562da5387dcec))
* **gd-to-ts:** resolve bare identifiers as class members ([19667ec](https://github.com/nnn3d/typescript-to-gdscript/commit/19667ecbb2dbd984c5d9e156cc56f9a761ca4568))
* **gd-to-ts:** use get_node naming for node path access ([b2a26b6](https://github.com/nnn3d/typescript-to-gdscript/commit/b2a26b661015281d3e0253db0380e75bd9c6c2d2))
* **gd-to-ts:** use this for static fields ([e0eb830](https://github.com/nnn3d/typescript-to-gdscript/commit/e0eb830c7f2e6afdc4a2bb4f65aac3d94ad1e055))
* **parser:** fix type generation ([94151b0](https://github.com/nnn3d/typescript-to-gdscript/commit/94151b03d1a78015280b27a4f524bff39bdc435d))
* **ts-to-gd:** fix comments ([35b55ce](https://github.com/nnn3d/typescript-to-gdscript/commit/35b55cebd56417ef87a6c21328371dd42097b2ce))
* **ts-to-gd:** fix in operator check ([98e9c76](https://github.com/nnn3d/typescript-to-gdscript/commit/98e9c76fbc437c13baa5f850e1cb268d88029e83))
* **ts-to-gd:** fix logical value conversion ([42a8d0f](https://github.com/nnn3d/typescript-to-gdscript/commit/42a8d0f2bb028478553a19bd4cd6ace9ad9689be))
* **ts-to-gd:** fix undefined checker ([156b9d4](https://github.com/nnn3d/typescript-to-gdscript/commit/156b9d4a394413849d2e523debb70b00c138cdee))
* **ts-to-gd:** map each multiline output line in source maps ([5ad5781](https://github.com/nnn3d/typescript-to-gdscript/commit/5ad57811ab6aea26595aebc5e7ece7de9e45a201))
* **typings:** add global function overrides ([deef299](https://github.com/nnn3d/typescript-to-gdscript/commit/deef299f95f45008e086f8933255a69015e2cb1b))
* **typings:** add reference path directives to generated index ([4b88490](https://github.com/nnn3d/typescript-to-gdscript/commit/4b88490589173cf1364a3a661c46071b713d9d99))
* **typings:** adjust global typings ([18d2940](https://github.com/nnn3d/typescript-to-gdscript/commit/18d29408c235f0ca46f2822ca44894ca4f1e24dc))
* **typings:** avoid type alias collisions for class scripts ([78e337a](https://github.com/nnn3d/typescript-to-gdscript/commit/78e337a68924e7ad22a1db0d036c817d5d5411c1))
* **typings:** fix Dictionary and Callable types ([5b08b20](https://github.com/nnn3d/typescript-to-gdscript/commit/5b08b2003ed6f2d665d77eca21723baebe7b9360))
* **typings:** fix generated typings ([5f05dc5](https://github.com/nnn3d/typescript-to-gdscript/commit/5f05dc59f45a21c337c6945ba82db179832a5061))
* **typings:** fix generated typings ([d87608a](https://github.com/nnn3d/typescript-to-gdscript/commit/d87608a75f68c73a12dbe2c876b8f0977edfc3bf))
* **typings:** fix generated typings ([caf354d](https://github.com/nnn3d/typescript-to-gdscript/commit/caf354d7ebcb578a304a54fa7138de5c853c7a83))
* **typings:** fix global type reference ([a17b8d6](https://github.com/nnn3d/typescript-to-gdscript/commit/a17b8d679a543832550c2b83e6fcb8487dda6426))
* **typings:** fix group typings ([8ea1fd6](https://github.com/nnn3d/typescript-to-gdscript/commit/8ea1fd6565af67ace2688f876954e8523c91a93a))
* **typings:** fix nested scene nodes ([e018726](https://github.com/nnn3d/typescript-to-gdscript/commit/e01872602f143244da59d2fc3472de209484b192))
* **typings:** fix NodePath type ([b2512db](https://github.com/nnn3d/typescript-to-gdscript/commit/b2512dbbab9f4c20aedc590e817b4321d15428ea))
* **typings:** fix OOM and update unique typing ([2adc305](https://github.com/nnn3d/typescript-to-gdscript/commit/2adc3051ba3ead91376f9eea8b91b4f3df889213))
* **typings:** fix ops type ([36cb335](https://github.com/nnn3d/typescript-to-gdscript/commit/36cb335c77f88cbc44cda4538e3981194441a12c))
* **typings:** fix scene inheritance ([0722775](https://github.com/nnn3d/typescript-to-gdscript/commit/07227750a49a8193c3d9708573f7fc2a1be64401))
* **typings:** fix scene typings ([e21e5a6](https://github.com/nnn3d/typescript-to-gdscript/commit/e21e5a65a9b2f1ade3035cbd5d5e9e798a7fe6f7))
* **typings:** fix typings ([ca87f29](https://github.com/nnn3d/typescript-to-gdscript/commit/ca87f291152c6cea46b382430f14e3d937848d52))
* **typings:** fix unique node typings ([426b484](https://github.com/nnn3d/typescript-to-gdscript/commit/426b4842fd828f3c3348fa24f5f62acfae318f7a))
* **typings:** override ProjectSettings declarations ([f9a5baf](https://github.com/nnn3d/typescript-to-gdscript/commit/f9a5baff24f34327fc9d18a388f8923f6a3a31a0))
* **typings:** preserve override JSDoc in generated typings ([9494a29](https://github.com/nnn3d/typescript-to-gdscript/commit/9494a29916dc680342f7e9623a25780e8ee6ec00))
* **typings:** refine value type generation ([0a0c396](https://github.com/nnn3d/typescript-to-gdscript/commit/0a0c396cec206c38fc8bda6dbffebe30bb3464da))
* **typings:** remove invalid type keyword in get_node return ([2c4f6a9](https://github.com/nnn3d/typescript-to-gdscript/commit/2c4f6a95d3b3a81e92217b27d9b2a492c1a2f4d3))
* **typings:** resolve parent chain for scriptless scene roots ([9386288](https://github.com/nnn3d/typescript-to-gdscript/commit/9386288bddcb78bdb82f203d50969d004d42a5f4))
* **typings:** skip tree typings for non-node classes ([420fce0](https://github.com/nnn3d/typescript-to-gdscript/commit/420fce0b5ec3b3d9fe75a6f7b231b77fcb0c3130))
* write conversion temp files to os tmpdir ([8afe1e0](https://github.com/nnn3d/typescript-to-gdscript/commit/8afe1e069f474a8f8a78cf3c5921dc2f11e376df))

### Performance Improvements

* **eslint:** add ts program cache ([3bda816](https://github.com/nnn3d/typescript-to-gdscript/commit/3bda816d4e12c17c66ed5948884f94ced0b32822))
* **typings:** improve performance ([3a3267b](https://github.com/nnn3d/typescript-to-gdscript/commit/3a3267b7d8667f084ff8be2bf608374b8f7fc556))
* **typings:** improve typings generation performance ([bebc9b9](https://github.com/nnn3d/typescript-to-gdscript/commit/bebc9b98bbdb01f6cb909b1f5cfaa370dc025813))

### Reverts

* **gd-to-ts:** roll back default params generation ([de17ac2](https://github.com/nnn3d/typescript-to-gdscript/commit/de17ac260b6febbedd2fbe0efe5c36e12ef4191f))
