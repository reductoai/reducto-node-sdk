# Changelog

## 0.22.0 (2026-12-08)

Full Changelog: [v0.21.0...v0.22.0](https://github.com/reductoai/reducto-node-sdk/compare/v0.21.0...v0.22.0)

### Features

* **parse:** add `settings.model: 'r-1-latest'` and `'r-1-mini-latest'`, which opt in to the newest R-1 checkpoints before they become the stable `r-1` / `r-1-mini` ([05f6ad2](https://github.com/reductoai/reducto-node-sdk/commit/05f6ad2))
* **parse:** add `settings.auto_route`. With `model: 'r-1-mini'`, hard pages (charts, difficult handwriting, very complex tables) route to `r-1`. Hosted only, defaults to `false` ([05f6ad2](https://github.com/reductoai/reducto-node-sdk/commit/05f6ad2))
* **edit:** responses include `warnings`, and form widgets include `filled` ([05f6ad2](https://github.com/reductoai/reducto-node-sdk/commit/05f6ad2))
* **usage:** `extract_model` can be `'Deep Extract v4c'` ([05f6ad2](https://github.com/reductoai/reducto-node-sdk/commit/05f6ad2))

### Bug Fixes

* **upload:** `deleteUpload` now percent-encodes the `reducto://` file id in the request path. Since the API's proxy change around Nov 24 the unencoded `//` was collapsed and every delete returned 404 ([6fd93ee](https://github.com/reductoai/reducto-node-sdk/commit/6fd93ee))

### Documentation

* fix a broken docs link and add canonical Reducto links ([fda62ae](https://github.com/reductoai/reducto-node-sdk/commit/fda62ae))

## 0.21.0 (2026-11-14)

Full Changelog: [v0.20.0...v0.21.0](https://github.com/reductoai/reducto-node-sdk/compare/v0.20.0...v0.21.0)

### Features

* **auth:** add workload identity federation. Pass `workloadIdentity: { identityProviderId, provider }` to `new Reducto()`, or set `REDUCTO_IDENTITY_PROVIDER_ID` with `REDUCTO_IDENTITY_TOKEN_FILE` or `REDUCTO_IDENTITY_TOKEN`. The client exchanges the platform token at `<baseURL>/oauth/token` for a short-lived access token, caches it, and refreshes it before expiry. `apiKey` and `workloadIdentity` are mutually exclusive. API key behavior does not change ([0783a94](https://github.com/reductoai/reducto-node-sdk/commit/0783a94))
* **auth:** add `reductoai/auth` token providers: `identityTokenFile`, `k8sServiceAccountTokenProvider`, `gcpIdTokenProvider`, `azureManagedIdentityTokenProvider`, `githubActionsTokenProvider`, `awsWebIdentityTokenProvider` ([0783a94](https://github.com/reductoai/reducto-node-sdk/commit/0783a94))
* **auth:** add `OAuthError` (token exchange failures) and `SubjectTokenProviderError` ([0783a94](https://github.com/reductoai/reducto-node-sdk/commit/0783a94))

## 0.20.0 (2026-11-04)

Full Changelog: [v0.19.0...v0.20.0](https://github.com/reductoai/reducto-node-sdk/compare/v0.19.0...v0.20.0)

### Features

* **parse:** add `settings.model: 'r-1-mini'`, a lower-cost R-1 model. It does not accept spreadsheets and is not available on-prem ([0d6fdf0](https://github.com/reductoai/reducto-node-sdk/commit/0d6fdf0))
* **usage:** `ParseUsageBreakdown.parse_model` can be `'R-1 Mini'` ([0d6fdf0](https://github.com/reductoai/reducto-node-sdk/commit/0d6fdf0))

### Notes

* **parse:** the API now defaults `settings.embed_pdf_metadata_dpi` to 200 (was 100). Set it to 100 to keep the smaller output PDFs

## 0.19.0 (2026-10-24)

Full Changelog: [v0.18.0...v0.19.0](https://github.com/reductoai/reducto-node-sdk/compare/v0.18.0...v0.19.0)

### Features

* **classify:** add `client.classify.runJob()` for `POST /classify_async`, with `async` config. It returns `AsyncClassifyResponse`; poll the result with `client.job.get(jobId)`
* **parse:** add `settings.return_citations` for per-word and per-cell citation boxes (requires `settings.model: 'r-1'`)
* **extract:** add `duration` to `ExtractResponse` and `V3Extract`

### Breaking Changes

* **parse:** remove `return_overlays` from `FigureAgentic`. The API no longer lists it

## 0.18.0 (2026-09-11)

Full Changelog: [v0.17.0...v0.18.0](https://github.com/reductoai/reducto-node-sdk/compare/v0.17.0...v0.18.0)

### Features

* **job:** add `client.job.delete(jobId, { include_persisted })` (`DELETE /job/{job_id}`) ([57a3f13](https://github.com/reductoai/reducto-node-sdk/commit/57a3f13))
* sync types with the OpenAPI spec: `queue_priority: 'standard'`, `priority`, `force_url_result`, `hybrid_vpc`, `tenant_throttling`, `advanced_chart_agent`, `extract_document_properties`, `embed_pdf_metadata_dpi`, extract `page_range`, `ChartResponse`, `ExtractUsageBreakdown`, `'Chart'` job type ([57a3f13](https://github.com/reductoai/reducto-node-sdk/commit/57a3f13))

### Chores

* remove Stainless tooling; drop the `x-stainless-*` request headers ([461ed38](https://github.com/reductoai/reducto-node-sdk/commit/461ed38), [2d15cb4](https://github.com/reductoai/reducto-node-sdk/commit/2d15cb4))
* add OpenAPI spec drift check ([7661e09](https://github.com/reductoai/reducto-node-sdk/commit/7661e09))

### Breaking Changes

* **classify:** `persist_results` removed from `ClassifyConfig` (no longer in the API spec)

## 0.17.0 (2026-09-03)

Full Changelog: [v0.16.0...v0.17.0](https://github.com/reductoai/reducto-node-sdk/compare/v0.16.0...v0.17.0)

### Features

* **parse:** add `settings.model` (`r-1` | `legacy`) ([2e37b9e](https://github.com/reductoai/reducto-node-sdk/commit/2e37b9e))

## 0.16.0 (2026-06-11)

Full Changelog: [v0.15.0...v0.16.0](https://github.com/reductoai/reducto-node-sdk/compare/v0.15.0...v0.16.0)

### Features

* **api:** api update ([950833f](https://github.com/reductoai/reducto-node-sdk/commit/950833f2b4033ae34f1ecce63908fa62e70aceab))
* **api:** api update ([c10b6b0](https://github.com/reductoai/reducto-node-sdk/commit/c10b6b09962ada7884df6bb9d12cbdd1ab8a0b9e))
* **api:** api update ([f5f9552](https://github.com/reductoai/reducto-node-sdk/commit/f5f955224c9fa93226752f0879eb425fa73d77a3))


### Bug Fixes

* **types:** accept Uploadable in upload file param ([cc57e7b](https://github.com/reductoai/reducto-node-sdk/commit/cc57e7be55efb61a63b5b3cfe7041e2270a21455))


### Chores

* add Renovate config and SHA-pin GitHub Actions ([7e64dc8](https://github.com/reductoai/reducto-node-sdk/commit/7e64dc8548bafe76ee4d830d80264ebc4f4cf27b))


### Styles

* format renovate.json with Prettier ([84f98c8](https://github.com/reductoai/reducto-node-sdk/commit/84f98c88465d19b5ee1c7932b10b45b95135db4e))

## 0.15.0 (2026-03-29)

Full Changelog: [v0.14.0...v0.15.0](https://github.com/reductoai/reducto-node-sdk/compare/v0.14.0...v0.15.0)

### Features

* **api:** Add transform to fix file upload type for /upload endpoint ([e3c05a0](https://github.com/reductoai/reducto-node-sdk/commit/e3c05a02aaca5190c00e016ad9dbaafe4135bafe))
* **api:** api update ([7e42241](https://github.com/reductoai/reducto-node-sdk/commit/7e42241bf9f6ab60d59c4ca9668784c36f3739f4))
* **api:** manual updates ([fb2a3e6](https://github.com/reductoai/reducto-node-sdk/commit/fb2a3e6428aa9f109cdebb8dafbcc96f50ab7d90))
* **api:** manual updates ([c387965](https://github.com/reductoai/reducto-node-sdk/commit/c387965fa78cf8c5496abcca3cf42258fd6291d3))
* **api:** manual updates ([e82218a](https://github.com/reductoai/reducto-node-sdk/commit/e82218ae910e6e457f2b5bb8f14f6d48dbcb7fd8))
* **api:** manual updates ([67369ea](https://github.com/reductoai/reducto-node-sdk/commit/67369eaa93220cb1848d29c967c9113b805bce7c))
* **api:** manual updates ([575285c](https://github.com/reductoai/reducto-node-sdk/commit/575285c3b55865d10ea1eb5ca79e0421635cafa1))
* **api:** manual updates ([852ff65](https://github.com/reductoai/reducto-node-sdk/commit/852ff6560ddbb4a46cd0425127775ea51b7a665a))
* **api:** manual updates ([20c4c53](https://github.com/reductoai/reducto-node-sdk/commit/20c4c53f39536598146ed2f16bb5249fce794d7a))
* **api:** manual updates ([42d9e58](https://github.com/reductoai/reducto-node-sdk/commit/42d9e58a0706a8967ade6a952da3372206aeab99))
* **api:** manual updates ([cd0f66c](https://github.com/reductoai/reducto-node-sdk/commit/cd0f66c7f0cc4c8c409ab7c2f72f4d20309c881b))
* **api:** manual updates ([ff670d3](https://github.com/reductoai/reducto-node-sdk/commit/ff670d3143e28c0bb281eb58846175e5b60f7000))
* **api:** manual updates ([927f36e](https://github.com/reductoai/reducto-node-sdk/commit/927f36e60fa518b00e18b1e827fe2bef97c31e48))
* **api:** manual updates ([346d1a6](https://github.com/reductoai/reducto-node-sdk/commit/346d1a66d3eb1e4fd5b6424991b9b3916a801b31))
* **api:** manual updates ([eebca48](https://github.com/reductoai/reducto-node-sdk/commit/eebca48ef6309ee769843e0c47eb06517d4b8b09))
* **api:** remove transforms ([40c6c24](https://github.com/reductoai/reducto-node-sdk/commit/40c6c2467d2a19dbc1cbf78a1138156e14f8cc2a))


### Chores

* **ci:** skip lint on metadata-only changes ([944dbac](https://github.com/reductoai/reducto-node-sdk/commit/944dbac8470bbae67d943245f6eb8541a9b54ca5))

## 0.14.0 (2026-03-24)

Full Changelog: [v0.13.0...v0.14.0](https://github.com/reductoai/reducto-node-sdk/compare/v0.13.0...v0.14.0)

### Features

* **api:** api update ([30c30e1](https://github.com/reductoai/reducto-node-sdk/commit/30c30e1f01b7b4c61dbfa1b5be2131f6bf8b393e))
* **api:** api update ([d11ad60](https://github.com/reductoai/reducto-node-sdk/commit/d11ad6012aba58e5a6742e214bdf9c2330aa838a))
* **api:** api update ([9c1a856](https://github.com/reductoai/reducto-node-sdk/commit/9c1a85657c3d6d94eac9cf7f938771e4ff3aeef8))
* **api:** api update ([380fa3b](https://github.com/reductoai/reducto-node-sdk/commit/380fa3b5cd05dbad8a001bdcab6ab61bfc4f0cc7))
* **api:** api update ([7809f77](https://github.com/reductoai/reducto-node-sdk/commit/7809f7722c1c2c553ad3337229b9388977254e4e))
* **api:** api update ([1f987fb](https://github.com/reductoai/reducto-node-sdk/commit/1f987fb226f1e4c2d6dc2f7a93ccdd3f79b17165))
* **api:** api update ([ee1424c](https://github.com/reductoai/reducto-node-sdk/commit/ee1424c6ce3726ac2e0a8b14799b23bdd7cf5b80))
* **api:** api update ([f2e686f](https://github.com/reductoai/reducto-node-sdk/commit/f2e686fbdd7e79a93975813553f00c3d6a3f27da))
* **api:** api update ([4835bff](https://github.com/reductoai/reducto-node-sdk/commit/4835bffb9fb214136f5e943351d16c2077e16d2f))
* **api:** api update ([fe7b7b2](https://github.com/reductoai/reducto-node-sdk/commit/fe7b7b2bdede6e7d91e298ac57f16f64582012a5))
* **api:** api update ([1f64e17](https://github.com/reductoai/reducto-node-sdk/commit/1f64e171a54adf2bb387601da2b7c2db4a1fd6ae))
* **api:** api update ([0b036c8](https://github.com/reductoai/reducto-node-sdk/commit/0b036c88555b3699b280979e2784e68c99d480a3))
* **api:** api update ([37d1e9b](https://github.com/reductoai/reducto-node-sdk/commit/37d1e9b68358ae4ec9f8e9fa43c522b491b65d48))
* **api:** api update ([3fff9d0](https://github.com/reductoai/reducto-node-sdk/commit/3fff9d03440d49dd7dc42293bdccdcd96bea5c26))
* **api:** api update ([4234099](https://github.com/reductoai/reducto-node-sdk/commit/42340999ca0976567bff5f8297af3438640ea481))
* **api:** api update ([375f898](https://github.com/reductoai/reducto-node-sdk/commit/375f89847c91462034a3a358a67f6368f4043e95))
* **api:** api update ([6f83d8b](https://github.com/reductoai/reducto-node-sdk/commit/6f83d8b5c62ebf40488fae811ad2efca06f45c7c))
* **api:** api update ([3885830](https://github.com/reductoai/reducto-node-sdk/commit/3885830b959fefe73a7b26dc3a2ecff719b4a9f2))
* **api:** api update ([95c7a86](https://github.com/reductoai/reducto-node-sdk/commit/95c7a86249bf78b6164d648e34c161213ef098dd))
* **api:** api update ([1a746fc](https://github.com/reductoai/reducto-node-sdk/commit/1a746fc043c060a266bf87cd575945cb8077290f))
* **api:** api update ([6398260](https://github.com/reductoai/reducto-node-sdk/commit/6398260030d99c5707906aa51e0574580001468c))
* **api:** api update ([3104233](https://github.com/reductoai/reducto-node-sdk/commit/31042333c8bdb44df5be843d72a6ce73114ddbec))
* **api:** api update ([31a32f1](https://github.com/reductoai/reducto-node-sdk/commit/31a32f15eed8d855d3f17794a6ba0a01a8c7bc37))
* **api:** api update ([869f688](https://github.com/reductoai/reducto-node-sdk/commit/869f688baf43a76936766a10e2e39fb2d92730c5))
* **api:** api update ([1bc5ebb](https://github.com/reductoai/reducto-node-sdk/commit/1bc5ebb13d723d2f2dd08b22cf9de56c2f1f581e))
* **api:** api update ([de2dad4](https://github.com/reductoai/reducto-node-sdk/commit/de2dad4e85c0e2846737a1b282aea23529c33bc5))
* **api:** api update ([21a0bc0](https://github.com/reductoai/reducto-node-sdk/commit/21a0bc0317272966c09e56229dc1b43c63b74e23))
* **api:** api update ([816ec6b](https://github.com/reductoai/reducto-node-sdk/commit/816ec6b489eed42d237f92431e3546145f7efa2f))
* **api:** manual updates ([fd3f6e2](https://github.com/reductoai/reducto-node-sdk/commit/fd3f6e2467d1900ea41884a633521b2453781e2e))
* **api:** manual updates ([7ed517c](https://github.com/reductoai/reducto-node-sdk/commit/7ed517cc2583869fc0964e19d0752da82703a6f4))
* **api:** manual updates ([eb92503](https://github.com/reductoai/reducto-node-sdk/commit/eb92503eabed860922088a06479431f285b9511f))
* **api:** manual updates ([12a3fa2](https://github.com/reductoai/reducto-node-sdk/commit/12a3fa257c3011beb28467c1ba8371f6c8fc2f22))
* **files:** add support for string alternative to file upload type ([6ab83a7](https://github.com/reductoai/reducto-node-sdk/commit/6ab83a76b2c240a44721ab2018c3af8cf94d7512))


### Bug Fixes

* **client:** preserve URL params already embedded in path ([59c9805](https://github.com/reductoai/reducto-node-sdk/commit/59c9805592e28602db91d80e1681e080bb861511))
* **docs/contributing:** correct pnpm link command ([cff59cc](https://github.com/reductoai/reducto-node-sdk/commit/cff59cca0aab03a23198288cd1ea11b0cc95f2ce))
* **mcp:** correct code tool API endpoint ([2c26c48](https://github.com/reductoai/reducto-node-sdk/commit/2c26c48cc5540089e4ca1717296638b4552784eb))
* **mcp:** return correct lines on typescript errors ([497e0ee](https://github.com/reductoai/reducto-node-sdk/commit/497e0ee1cb2d898b7fbee174363573393995148d))


### Chores

* break long lines in snippets into multiline ([9d52de4](https://github.com/reductoai/reducto-node-sdk/commit/9d52de4d7faa0b0a61a3ed55a0416270f26d2d51))
* **ci:** skip uploading artifacts on stainless-internal branches ([3b9dcfc](https://github.com/reductoai/reducto-node-sdk/commit/3b9dcfcde4abfd3212ca1d06dfb63d1c26717c26))
* **ci:** upgrade `actions/github-script` ([ce9af3a](https://github.com/reductoai/reducto-node-sdk/commit/ce9af3a38224880fa4475a831e129c7420e3d85a))
* **client:** do not parse responses with empty content-length ([7d0ca9a](https://github.com/reductoai/reducto-node-sdk/commit/7d0ca9acdfea271373512a7c5b2b6868220e627f))
* fix typo in descriptions ([9c4fa8a](https://github.com/reductoai/reducto-node-sdk/commit/9c4fa8a091e22f01e029b1e898b1ea0b7df8d110))
* **internal:** codegen related update ([75d075b](https://github.com/reductoai/reducto-node-sdk/commit/75d075b2b4fc068ce0c7d13ffb5aadbc35163ea0))
* **internal:** codegen related update ([12de323](https://github.com/reductoai/reducto-node-sdk/commit/12de3239143efba43a97f884ab454a6f9bf2fdfd))
* **internal:** codegen related update ([ba4aea5](https://github.com/reductoai/reducto-node-sdk/commit/ba4aea56bea1bc533d8c9dfa72fead39e214817c))
* **internal:** move stringifyQuery implementation to internal function ([77fbeb6](https://github.com/reductoai/reducto-node-sdk/commit/77fbeb61508bc627e19d5cf52ce87d803041135b))
* **internal:** remove mock server code ([c2d42e0](https://github.com/reductoai/reducto-node-sdk/commit/c2d42e0f5e7e41318f9fb1199e6530b2bc3b8765))
* **internal:** tweak CI branches ([40eb8b0](https://github.com/reductoai/reducto-node-sdk/commit/40eb8b09d0a7712d602df15702b53c5e8ba514ce))
* **internal:** update `actions/checkout` version ([ca6f81a](https://github.com/reductoai/reducto-node-sdk/commit/ca6f81aebf40afce8fdd8ec6fe35d32b90c48eef))
* **internal:** update gitignore ([e62d6d4](https://github.com/reductoai/reducto-node-sdk/commit/e62d6d4cd49c300976983b5a1710ccb2907673c0))
* **internal:** upgrade babel, qs, js-yaml ([93ee721](https://github.com/reductoai/reducto-node-sdk/commit/93ee721b989715136efdb83704739985a87947db))
* update mock server docs ([3036bda](https://github.com/reductoai/reducto-node-sdk/commit/3036bda24c93ab49d3b76e45bd895815b923b27e))

## 0.13.0 (2025-12-02)

Full Changelog: [v0.12.0...v0.13.0](https://github.com/reductoai/reducto-node-sdk/compare/v0.12.0...v0.13.0)

### Features

* **api:** api update ([36ee596](https://github.com/reductoai/reducto-node-sdk/commit/36ee596e4256727804d3428512fc881ea89172ca))
* **api:** api update ([919bfeb](https://github.com/reductoai/reducto-node-sdk/commit/919bfeb5b46be928a19105be62c399c2bc5c84e6))
* **api:** api update ([37e4976](https://github.com/reductoai/reducto-node-sdk/commit/37e49764b1ef20464a1537ba6538541c3310f7da))
* **api:** api update ([8e5c3b5](https://github.com/reductoai/reducto-node-sdk/commit/8e5c3b5ee76c660269e24f55cc60e4482dc97471))
* **api:** api update ([cb7f60a](https://github.com/reductoai/reducto-node-sdk/commit/cb7f60a1880f309f1bf77a70a270a6be28ad9ab5))
* **api:** api update ([dcb7d04](https://github.com/reductoai/reducto-node-sdk/commit/dcb7d046afb2c8b72dd2d4a8b0358910a83b3263))
* **api:** api update ([b4ef45f](https://github.com/reductoai/reducto-node-sdk/commit/b4ef45f42c69a991e87f5f83d5b442393b807c72))
* **api:** api update ([92c4803](https://github.com/reductoai/reducto-node-sdk/commit/92c4803e0e4252c97a12a0ac7da97b328ac5f0c4))
* **api:** api update ([0f3d785](https://github.com/reductoai/reducto-node-sdk/commit/0f3d7851a44623c5bcbe9849055f41b1153e220b))
* **api:** api update ([81429d3](https://github.com/reductoai/reducto-node-sdk/commit/81429d3942bdec078e44be090b98fa4d28b6d8da))
* **api:** api update ([b8e555f](https://github.com/reductoai/reducto-node-sdk/commit/b8e555fff6b1ffdb06b63271a8112c736f0ab95f))
* **api:** api update ([44265c1](https://github.com/reductoai/reducto-node-sdk/commit/44265c17f78e19d8697c4abec192bbf36f2eefac))
* **api:** api update ([dbc97cf](https://github.com/reductoai/reducto-node-sdk/commit/dbc97cfb016c72b35bed5c7d425b1c0e95328227))
* **api:** api update ([96692e5](https://github.com/reductoai/reducto-node-sdk/commit/96692e5a07305850fb84ea07e2066e7de67936b1))
* **api:** api update ([08c7575](https://github.com/reductoai/reducto-node-sdk/commit/08c7575fac275370987d065493689df7ce00753b))

## 0.12.0 (2025-10-14)

Full Changelog: [v0.11.0...v0.12.0](https://github.com/reductoai/reducto-node-sdk/compare/v0.11.0...v0.12.0)

### Features

* **api:** api update ([fb928e2](https://github.com/reductoai/reducto-node-sdk/commit/fb928e2f36190a9c735607f878fbadfed97c0404))
* **api:** api update ([2b3f201](https://github.com/reductoai/reducto-node-sdk/commit/2b3f20129ed20dd73c77cb6b521efaf4ad026b05))
* **api:** api update ([9381481](https://github.com/reductoai/reducto-node-sdk/commit/9381481cad3b859c58727a8d55f197ae84d4487b))
* **api:** change sdk to factor in /job/[id] and /jobs ([703df7d](https://github.com/reductoai/reducto-node-sdk/commit/703df7d60e8605e3a6bd1624e2cdc50d07a9f004))
* **api:** manual updates ([e5e541c](https://github.com/reductoai/reducto-node-sdk/commit/e5e541cdff35ff48dafe7310829dda689a81346f))
* **api:** manual updates ([65d27c4](https://github.com/reductoai/reducto-node-sdk/commit/65d27c44371d9f1c0482756d33b80b7fc38a5045))
* **api:** rename /jobs ([48d5c76](https://github.com/reductoai/reducto-node-sdk/commit/48d5c76fb282a92d7cc04b1f73bcb887c9108989))
* **api:** switch jobs back to job to be backwards compatible ([e9ecb37](https://github.com/reductoai/reducto-node-sdk/commit/e9ecb3757305145c42bb38193e4b5130c7fbf457))


### Performance Improvements

* faster formatting ([972dd3b](https://github.com/reductoai/reducto-node-sdk/commit/972dd3bb6ee28675039043bfc1f5d5808d0d7530))


### Chores

* **internal:** codegen related update ([42e9d85](https://github.com/reductoai/reducto-node-sdk/commit/42e9d851aaf0f815cd77c66349ada728dca83f6c))
* **internal:** fix incremental formatting in some cases ([b227316](https://github.com/reductoai/reducto-node-sdk/commit/b227316584b4f7b6652ccf8aa78b0860ae0dea06))
* **internal:** ignore .eslintcache ([1bd8c17](https://github.com/reductoai/reducto-node-sdk/commit/1bd8c173eb41b48d3f4cad4fa22d1e241e998d12))
* **internal:** remove .eslintcache ([6d9cc40](https://github.com/reductoai/reducto-node-sdk/commit/6d9cc409f24ec95c55ba48e0f4838d384f27af73))
* **internal:** remove deprecated `compilerOptions.baseUrl` from tsconfig.json ([40ff880](https://github.com/reductoai/reducto-node-sdk/commit/40ff880136c792a47125a279e091321fac240145))
* **internal:** use npm pack for build uploads ([730ece1](https://github.com/reductoai/reducto-node-sdk/commit/730ece1787a9ea464da1135dc4a3e9c86f4276bf))

## 0.11.0 (2025-09-23)

Full Changelog: [v0.10.0...v0.11.0](https://github.com/reductoai/reducto-node-sdk/compare/v0.10.0...v0.11.0)

### Features

* **api:** api update ([17dd92c](https://github.com/reductoai/reducto-node-sdk/commit/17dd92c70706201ae549e6979605c4a55910ebbd))
* **api:** api update ([3b5b671](https://github.com/reductoai/reducto-node-sdk/commit/3b5b671683d0674296cabd58cb1adda3b73ba707))
* **api:** manual updates ([a711eaa](https://github.com/reductoai/reducto-node-sdk/commit/a711eaa4a79e1ee2affd785b8c1de3f27fee83f6))


### Chores

* do not install brew dependencies in ./scripts/bootstrap by default ([925289e](https://github.com/reductoai/reducto-node-sdk/commit/925289e47a462431f2ecb364c9c9489bda2a8208))

## 0.10.0 (2025-09-16)

Full Changelog: [v0.9.0...v0.10.0](https://github.com/reductoai/reducto-node-sdk/compare/v0.9.0...v0.10.0)

### Features

* **api:** api update ([cac89dd](https://github.com/reductoai/reducto-node-sdk/commit/cac89dd3197e4a2e514423afddbb320fa0a79e52))
* **api:** api update ([1864c06](https://github.com/reductoai/reducto-node-sdk/commit/1864c0615abe65547050b2fde3af41dc175689dd))
* **api:** api update ([17d570d](https://github.com/reductoai/reducto-node-sdk/commit/17d570dcd42fb41c76b271867341535c29461a65))
* **api:** api update ([fe2f9ad](https://github.com/reductoai/reducto-node-sdk/commit/fe2f9ad88e99b641f94531729d7fb20b4ecb4f4c))
* **api:** api update ([ce00024](https://github.com/reductoai/reducto-node-sdk/commit/ce0002410c55cb98bc7ab036df84343dfa26107a))
* **api:** api update ([9fa16c6](https://github.com/reductoai/reducto-node-sdk/commit/9fa16c614b943914af02d4b4e261ecf07634367c))
* **api:** api update ([e3fe421](https://github.com/reductoai/reducto-node-sdk/commit/e3fe4218832626f7fe12b90be2585b4c46459bd3))
* **api:** api update ([a965dc1](https://github.com/reductoai/reducto-node-sdk/commit/a965dc19863fb6c22747280f6650a78a065512db))
* **api:** api update ([4cc9a0c](https://github.com/reductoai/reducto-node-sdk/commit/4cc9a0c5ea48e1268a2448406e36d337bc74bfb6))
* **api:** api update ([96d88ce](https://github.com/reductoai/reducto-node-sdk/commit/96d88ceea7f3ff195e065009073b4fffecb501fb))
* **api:** api update ([edfcbe4](https://github.com/reductoai/reducto-node-sdk/commit/edfcbe42f128f352f9518495248aa601c36a0305))
* **api:** manual updates ([afe71a6](https://github.com/reductoai/reducto-node-sdk/commit/afe71a6a681e5d4d8d809e242bf898dbd6ac2447))
* **api:** manual updates ([219aabf](https://github.com/reductoai/reducto-node-sdk/commit/219aabff7d08f535ac2d413d218c45620cb3c883))
* **api:** manual updates ([bbedc3b](https://github.com/reductoai/reducto-node-sdk/commit/bbedc3b803d15e0326375b775ea5fc4486bbf1da))


### Bug Fixes

* coerce nullable values to undefined ([906d867](https://github.com/reductoai/reducto-node-sdk/commit/906d867184e6d72fa3662be389f30b407988a730))


### Chores

* ci build action ([e8a5ca1](https://github.com/reductoai/reducto-node-sdk/commit/e8a5ca103774a6dacef4c7170132528c782f0f2f))
* update CI script ([4f2c094](https://github.com/reductoai/reducto-node-sdk/commit/4f2c0941d3ccb58d9fb25939e995defc33ed40ad))

## 0.9.0 (2025-08-22)

Full Changelog: [v0.8.0...v0.9.0](https://github.com/reductoai/reducto-node-sdk/compare/v0.8.0...v0.9.0)

### Features

* **api:** api update ([056751e](https://github.com/reductoai/reducto-node-sdk/commit/056751e68e2d584a57e56aeeb5d8c8037f9f1f31))
* **api:** api update ([747e53d](https://github.com/reductoai/reducto-node-sdk/commit/747e53d115265f46ad0ff98114d3f6d7376b502c))
* **api:** api update ([72fe1bb](https://github.com/reductoai/reducto-node-sdk/commit/72fe1bb6e31c38df069a3360d798a09fe5dfcdde))
* **api:** api update ([a4b0895](https://github.com/reductoai/reducto-node-sdk/commit/a4b0895f3cdf97eaa734254f259b641b54565866))
* **api:** api update ([257fea1](https://github.com/reductoai/reducto-node-sdk/commit/257fea13bcfedf853085ebb702ecd91387139e3d))
* **api:** api update ([22d9d51](https://github.com/reductoai/reducto-node-sdk/commit/22d9d51300e4c7b2f8675e54839010f1bd6fe702))
* **api:** api update ([9f6f491](https://github.com/reductoai/reducto-node-sdk/commit/9f6f49146a6640fb66267eff812b3a641f5758d2))
* **api:** api update ([c0c703b](https://github.com/reductoai/reducto-node-sdk/commit/c0c703bac0c80d9203371ddba69086053f413ed4))
* **api:** api update ([4d0203b](https://github.com/reductoai/reducto-node-sdk/commit/4d0203b9c66b36776f8c0548b9d39ed241c85ec7))
* **api:** api update ([03e6cd5](https://github.com/reductoai/reducto-node-sdk/commit/03e6cd5a53cf176a32a22b132afdfd1b6aae830c))
* **api:** api update ([61de1dc](https://github.com/reductoai/reducto-node-sdk/commit/61de1dc0b4c4fe382506a8d114d2eec081d9df52))
* **api:** manual updates ([0b7ccc1](https://github.com/reductoai/reducto-node-sdk/commit/0b7ccc1696a52b9b109c708bc5443dc4ee10ec8d))
* **api:** manual updates ([f1d8077](https://github.com/reductoai/reducto-node-sdk/commit/f1d8077e576c6ab251129d8700de37f5b88dea05))


### Chores

* **deps:** update dependency node-fetch to v2.6.13 ([2cf2a02](https://github.com/reductoai/reducto-node-sdk/commit/2cf2a020167ca80c27a10ab79b6fc66f49d15443))
* **internal:** codegen related update ([abd2f41](https://github.com/reductoai/reducto-node-sdk/commit/abd2f4135609461b5d3eb9f891b929953afdb168))
* **internal:** formatting change ([182420b](https://github.com/reductoai/reducto-node-sdk/commit/182420b86c8f2936476738cb84f66c07b552aa74))
* **internal:** move publish config ([bb34e69](https://github.com/reductoai/reducto-node-sdk/commit/bb34e697efac2f86a13e000d23632fefb903399c))
* **internal:** remove redundant imports config ([12a3ef3](https://github.com/reductoai/reducto-node-sdk/commit/12a3ef313dd2a2eddab6cbe76d4916d5e5deb5dd))
* **internal:** update comment in script ([a93f300](https://github.com/reductoai/reducto-node-sdk/commit/a93f30088f1fbd24ec33ed615e9902bf7b84fc3d))
* update @stainless-api/prism-cli to v5.15.0 ([2f0dc96](https://github.com/reductoai/reducto-node-sdk/commit/2f0dc96a601bf8274a410afdbc802abbaeefdff8))

## 0.8.0 (2025-07-21)

Full Changelog: [v0.7.0...v0.8.0](https://github.com/reductoai/reducto-node-sdk/compare/v0.7.0...v0.8.0)

### Features

* **api:** add edit endpoint ([d51a8ee](https://github.com/reductoai/reducto-node-sdk/commit/d51a8ee7c267b9df116aeecd07f376f6dfbb4d5a))
* **api:** api update ([0a329f4](https://github.com/reductoai/reducto-node-sdk/commit/0a329f49d8a9cbc7c7fcfccc2bf9b0021ae5b843))
* **api:** api update ([0c996b1](https://github.com/reductoai/reducto-node-sdk/commit/0c996b1ebb1f23ab1fb5c8c9ca2a06a7bb3ce6e3))
* **api:** api update ([51cd060](https://github.com/reductoai/reducto-node-sdk/commit/51cd060195538ae217434cc52750e374128778cd))


### Chores

* make some internal functions async ([610244a](https://github.com/reductoai/reducto-node-sdk/commit/610244a962c0e0333eb0ada6413bdc6b1a813d2d))

## 0.7.0 (2025-07-04)

Full Changelog: [v0.6.0...v0.7.0](https://github.com/reductoai/reducto-node-sdk/compare/v0.6.0...v0.7.0)

### Features

* **api:** api update ([b01a0a3](https://github.com/reductoai/reducto-node-sdk/commit/b01a0a3dbedcbe88ded46b20c0118c351c540a16))
* **api:** api update ([201a41e](https://github.com/reductoai/reducto-node-sdk/commit/201a41ea965ab234f72841aedd94233e0dc5dd30))
* **api:** api update ([299aee7](https://github.com/reductoai/reducto-node-sdk/commit/299aee70294d5a7f5ef4d5096aec9962bc2832d2))
* **api:** api update ([c5eaf24](https://github.com/reductoai/reducto-node-sdk/commit/c5eaf240b7859de3339efee6b93067603ed78e32))


### Bug Fixes

* **ci:** release-doctor — report correct token name ([d00050d](https://github.com/reductoai/reducto-node-sdk/commit/d00050d9e13575b5674580cb51a5368ee4d2c4f9))
* **client:** don't send `Content-Type` for bodyless methods ([22584e0](https://github.com/reductoai/reducto-node-sdk/commit/22584e090f6d060c13fe4da2ef46da386cb74b29))


### Chores

* **ci:** only run for pushes and fork pull requests ([4f6f864](https://github.com/reductoai/reducto-node-sdk/commit/4f6f8647e1e496987685f2153008213092c353f2))
* mention unit type in timeout docs ([d656f4c](https://github.com/reductoai/reducto-node-sdk/commit/d656f4c826435d3f9bf18492663a85637396d2ad))


### Refactors

* **types:** replace Record with mapped types ([468f46f](https://github.com/reductoai/reducto-node-sdk/commit/468f46f5a4f054f266baf22f8ce66092adb3a210))

## 0.6.0 (2025-06-20)

Full Changelog: [v0.5.0...v0.6.0](https://github.com/reductoai/reducto-node-sdk/compare/v0.5.0...v0.6.0)

### Features

* **api:** api update ([4b3a1e5](https://github.com/reductoai/reducto-node-sdk/commit/4b3a1e5652321b07f5fed4dd10d4ccbaeb741e62))
* **api:** api update ([d8cff4f](https://github.com/reductoai/reducto-node-sdk/commit/d8cff4fe24b0c50f3af8d90a3d0c7d53c403e837))
* **api:** api update ([dd18cd8](https://github.com/reductoai/reducto-node-sdk/commit/dd18cd81ea95ba9491f4a6574d97d516516f0d4b))
* **api:** api update ([212b9c4](https://github.com/reductoai/reducto-node-sdk/commit/212b9c467a8e1e9919e3e566fa856e0d4d65c4a5))
* **api:** api update ([0d42cf7](https://github.com/reductoai/reducto-node-sdk/commit/0d42cf7509b4250d9fe18690715a2ac032cdd015))
* **api:** api update ([aa09344](https://github.com/reductoai/reducto-node-sdk/commit/aa093446e70d954d59246ea1c892706536887462))
* **api:** api update ([b87a753](https://github.com/reductoai/reducto-node-sdk/commit/b87a753978425d5e582486b3c6a4bee1ebb62107))
* **client:** add support for endpoint-specific base URLs ([3103d3f](https://github.com/reductoai/reducto-node-sdk/commit/3103d3f9296c15c88804563671e07049c7f4e63b))


### Bug Fixes

* publish script — handle NPM errors correctly ([5078b43](https://github.com/reductoai/reducto-node-sdk/commit/5078b4384a2ba082d68c6d6ebd097c450a8fab34))


### Chores

* **ci:** bump node version for release workflows ([9957ba6](https://github.com/reductoai/reducto-node-sdk/commit/9957ba637b63db6db26b8097064ecb243f4240bf))
* **ci:** enable for pull requests ([afa06b0](https://github.com/reductoai/reducto-node-sdk/commit/afa06b09dc213f54011e8ae2126145e8c6fbc665))
* **docs:** grammar improvements ([a5b81a4](https://github.com/reductoai/reducto-node-sdk/commit/a5b81a4b6a62266882146335c93ac26e1d8bab60))
* **docs:** use top-level-await in example snippets ([c88700b](https://github.com/reductoai/reducto-node-sdk/commit/c88700b9a90da2b56d63e13e48c6c6baccb87015))
* improve publish-npm script --latest tag logic ([ce0a0a1](https://github.com/reductoai/reducto-node-sdk/commit/ce0a0a1513fcc575c60d51840d5b54cdb812dcd0))
* **internal:** make base APIResource abstract ([b8858f3](https://github.com/reductoai/reducto-node-sdk/commit/b8858f3648968f847ea29c2f4632021469e67d75))

## 0.5.0 (2025-05-06)

Full Changelog: [v0.4.0...v0.5.0](https://github.com/reductoai/reducto-node-sdk/compare/v0.4.0...v0.5.0)

### Features

* **api:** api update ([8664dbb](https://github.com/reductoai/reducto-node-sdk/commit/8664dbbbdfb5315ea6ec9e87d66b61bf2e20333a))
* **api:** api update ([c7dab27](https://github.com/reductoai/reducto-node-sdk/commit/c7dab270d33f73f350f9d76e2ace46255b562085))
* **api:** api update ([1607217](https://github.com/reductoai/reducto-node-sdk/commit/1607217fe381f6c951d034f0ff0c93a7498a12e7))
* **api:** api update ([7881e06](https://github.com/reductoai/reducto-node-sdk/commit/7881e0680e36524591936711c26df8409bbff81d))
* **api:** api update ([26f049c](https://github.com/reductoai/reducto-node-sdk/commit/26f049cac6362cca5ea545a43c20c337ec3ffe96))
* **api:** api update ([f4e25a1](https://github.com/reductoai/reducto-node-sdk/commit/f4e25a1a2751cd64f42aa60b60c35aaa57c98d65))
* **api:** api update ([8c67530](https://github.com/reductoai/reducto-node-sdk/commit/8c675308e0365e63fd6f5b0c54562b8ac357fc44))
* **api:** api update ([cdcf4a7](https://github.com/reductoai/reducto-node-sdk/commit/cdcf4a7ae3dfe3a01ac72ff43513a2fd08e2b2bc))
* **api:** api update ([23d4a64](https://github.com/reductoai/reducto-node-sdk/commit/23d4a64d3e575d8e1f80b3e5b7823b1db0705fbd))
* **api:** api update ([45517d0](https://github.com/reductoai/reducto-node-sdk/commit/45517d0f35164f0fd77553335919b8487e1db8f8))
* **api:** api update ([91337ff](https://github.com/reductoai/reducto-node-sdk/commit/91337ffaedfb1eb0193b2179e24081c745b31db6))
* **api:** api update ([bf94264](https://github.com/reductoai/reducto-node-sdk/commit/bf9426455304dd896c2aeaf084f6b760b0356f11))
* **api:** api update ([307e559](https://github.com/reductoai/reducto-node-sdk/commit/307e559be7717abc3d6298d8ff7e51dbdbc5329b))
* **api:** api update ([bbc6437](https://github.com/reductoai/reducto-node-sdk/commit/bbc6437bde2ac5b901f3ef952dddd6aa9fb3a76f))
* **api:** api update ([98bbac3](https://github.com/reductoai/reducto-node-sdk/commit/98bbac34ac2304847529577ce19672af9ddd6659))
* **api:** api update ([1d7b7ab](https://github.com/reductoai/reducto-node-sdk/commit/1d7b7ab7418654a88750fcdf7cfdc902bf10c238))
* **api:** api update ([#46](https://github.com/reductoai/reducto-node-sdk/issues/46)) ([b789159](https://github.com/reductoai/reducto-node-sdk/commit/b78915972ab54a477816e97eeb8d06ad1442d788))
* **api:** api update ([#47](https://github.com/reductoai/reducto-node-sdk/issues/47)) ([72034ee](https://github.com/reductoai/reducto-node-sdk/commit/72034ee018e5b41fee7aa944e3b7bc05dca0a1bc))
* **api:** api update ([#48](https://github.com/reductoai/reducto-node-sdk/issues/48)) ([88063e8](https://github.com/reductoai/reducto-node-sdk/commit/88063e8ab20838946319f94a59a7ed82cfab48b1))
* **api:** api update ([#49](https://github.com/reductoai/reducto-node-sdk/issues/49)) ([7a8eb77](https://github.com/reductoai/reducto-node-sdk/commit/7a8eb77e93b8cd2c52d034ef7c097d321241d37d))
* **api:** manual updates ([102c2da](https://github.com/reductoai/reducto-node-sdk/commit/102c2da8cfdc4a08a8fa730ce5cc7c57dc1e8102))
* **api:** manual updates ([1106b4d](https://github.com/reductoai/reducto-node-sdk/commit/1106b4d2e72967ae4dc5f2993730e41b62c7e3c9))
* **api:** manual updates ([#44](https://github.com/reductoai/reducto-node-sdk/issues/44)) ([352c2c2](https://github.com/reductoai/reducto-node-sdk/commit/352c2c266d9bec828722bcdd03c98feb0b28e51e))


### Chores

* **ci:** add timeout thresholds for CI jobs ([3a6f570](https://github.com/reductoai/reducto-node-sdk/commit/3a6f5708d4659d0354730114cf3c0bdc16da2afa))
* **ci:** only use depot for staging repos ([47c047d](https://github.com/reductoai/reducto-node-sdk/commit/47c047daa8b6efb9031cf5ada4b1a8e3e4ccd868))
* **client:** minor internal fixes ([e1d0f93](https://github.com/reductoai/reducto-node-sdk/commit/e1d0f9384e48accfdad4ac3a8df4a129deef5bb2))
* **internal:** codegen related update ([73a44a1](https://github.com/reductoai/reducto-node-sdk/commit/73a44a1735031991f874985ed97359cacb21b5fd))
* **internal:** reduce CI branch coverage ([6e7d86f](https://github.com/reductoai/reducto-node-sdk/commit/6e7d86f608abedbd027fa66f1d6b403a493df55a))
* **internal:** upload builds and expand CI branch coverage ([6c413d6](https://github.com/reductoai/reducto-node-sdk/commit/6c413d666eac7eb0d8f875c59f30f0e445a8538d))


### Documentation

* **readme:** fix typo ([adae245](https://github.com/reductoai/reducto-node-sdk/commit/adae24505b55708cb1eed271416de0cba9086da6))

## 0.4.0 (2025-04-04)

Full Changelog: [v0.3.0...v0.4.0](https://github.com/reductoai/reducto-node-sdk/compare/v0.3.0...v0.4.0)

### Features

* **api:** api update ([#30](https://github.com/reductoai/reducto-node-sdk/issues/30)) ([bb9b6dc](https://github.com/reductoai/reducto-node-sdk/commit/bb9b6dcdcf2c18b901dd0c67aabc2923b2475b6d))
* **api:** api update ([#32](https://github.com/reductoai/reducto-node-sdk/issues/32)) ([d2f4b3c](https://github.com/reductoai/reducto-node-sdk/commit/d2f4b3cee3936085ddf86cb43411a9de20ba054c))
* **api:** api update ([#33](https://github.com/reductoai/reducto-node-sdk/issues/33)) ([1753779](https://github.com/reductoai/reducto-node-sdk/commit/17537795519d5efcba4e727e35a699a382baa83d))
* **api:** api update ([#34](https://github.com/reductoai/reducto-node-sdk/issues/34)) ([e814ed9](https://github.com/reductoai/reducto-node-sdk/commit/e814ed92eede085a013cdc7a7f80d01ee9b4a7b6))
* **api:** api update ([#35](https://github.com/reductoai/reducto-node-sdk/issues/35)) ([a8819aa](https://github.com/reductoai/reducto-node-sdk/commit/a8819aa2038ff3a4ebc3e8569b5d1347f7d0d091))
* **api:** api update ([#37](https://github.com/reductoai/reducto-node-sdk/issues/37)) ([83125e1](https://github.com/reductoai/reducto-node-sdk/commit/83125e16052d5110966fe2623991acade8fd6072))
* **api:** api update ([#38](https://github.com/reductoai/reducto-node-sdk/issues/38)) ([778db4d](https://github.com/reductoai/reducto-node-sdk/commit/778db4d5f4c86f11959c1dce549bc631e61e05d5))


### Bug Fixes

* **api:** improve type resolution when importing as a package ([#41](https://github.com/reductoai/reducto-node-sdk/issues/41)) ([198c64a](https://github.com/reductoai/reducto-node-sdk/commit/198c64a93b0d356e75c89948cdea0d3d8357f8b1))
* **client:** send `X-Stainless-Timeout` in seconds ([#39](https://github.com/reductoai/reducto-node-sdk/issues/39)) ([08c94b9](https://github.com/reductoai/reducto-node-sdk/commit/08c94b9baaaf977fbfcc94602c756e38ef013085))
* **internal:** work around https://github.com/vercel/next.js/issues/76881 ([#36](https://github.com/reductoai/reducto-node-sdk/issues/36)) ([f31b51e](https://github.com/reductoai/reducto-node-sdk/commit/f31b51e304e422427b5b73d964c5e13612c74b4c))


### Chores

* **internal:** add aliases for Record and Array ([#40](https://github.com/reductoai/reducto-node-sdk/issues/40)) ([8ffc917](https://github.com/reductoai/reducto-node-sdk/commit/8ffc9178501d0aee5845617bcd23e4fa6507ba2b))

## 0.3.0 (2025-03-22)

Full Changelog: [v0.2.0...v0.3.0](https://github.com/reductoai/reducto-node-sdk/compare/v0.2.0...v0.3.0)

### Features

* **api:** api update ([#22](https://github.com/reductoai/reducto-node-sdk/issues/22)) ([630ac4d](https://github.com/reductoai/reducto-node-sdk/commit/630ac4d1af86f0571741d9fc996a96995c50007d))
* **api:** api update ([#23](https://github.com/reductoai/reducto-node-sdk/issues/23)) ([56d80e3](https://github.com/reductoai/reducto-node-sdk/commit/56d80e39ee31c2930783d823e067fc112cda3455))
* **api:** api update ([#24](https://github.com/reductoai/reducto-node-sdk/issues/24)) ([2574f5d](https://github.com/reductoai/reducto-node-sdk/commit/2574f5de02de2c9df0ca0b8de825442f46766ad3))
* **api:** api update ([#27](https://github.com/reductoai/reducto-node-sdk/issues/27)) ([6cc4e9c](https://github.com/reductoai/reducto-node-sdk/commit/6cc4e9c194a5e779fc4890d497c2221fa8d1b3ed))


### Bug Fixes

* avoid type error in certain environments ([#28](https://github.com/reductoai/reducto-node-sdk/issues/28)) ([546c952](https://github.com/reductoai/reducto-node-sdk/commit/546c9524d72028cffec40b9c6973c6628ae37546))


### Chores

* **exports:** cleaner resource index imports ([#25](https://github.com/reductoai/reducto-node-sdk/issues/25)) ([977f7a8](https://github.com/reductoai/reducto-node-sdk/commit/977f7a81cb37804613fc35532461a5dcb1476367))
* **exports:** stop using path fallbacks ([#26](https://github.com/reductoai/reducto-node-sdk/issues/26)) ([3b10332](https://github.com/reductoai/reducto-node-sdk/commit/3b1033256931afdb55f5bd8e7efe444d8390c1c9))

## 0.2.0 (2025-03-15)

Full Changelog: [v0.1.0...v0.2.0](https://github.com/reductoai/reducto-node-sdk/compare/v0.1.0...v0.2.0)

### Features

* add SKIP_BREW env var to ./scripts/bootstrap ([#15](https://github.com/reductoai/reducto-node-sdk/issues/15)) ([b65224e](https://github.com/reductoai/reducto-node-sdk/commit/b65224e425b763348cb374146c89760b0cafac3d))
* **api:** api update ([#18](https://github.com/reductoai/reducto-node-sdk/issues/18)) ([8d7f4e0](https://github.com/reductoai/reducto-node-sdk/commit/8d7f4e0f99b8c6c9f13b90f2243837a7ab26c3fd))
* **client:** accept RFC6838 JSON content types ([#17](https://github.com/reductoai/reducto-node-sdk/issues/17)) ([4da9c07](https://github.com/reductoai/reducto-node-sdk/commit/4da9c074d07b96a90a38b25b9e5215fdd1619d32))


### Chores

* **internal:** remove extra empty newlines ([#19](https://github.com/reductoai/reducto-node-sdk/issues/19)) ([dd0554d](https://github.com/reductoai/reducto-node-sdk/commit/dd0554d51761fb3e4e7450fb649203b450798bd5))

## 0.1.0 (2025-03-10)

Full Changelog: [v0.1.0-alpha.1...v0.1.0](https://github.com/reductoai/reducto-node-sdk/compare/v0.1.0-alpha.1...v0.1.0)

### Features

* **api:** api update ([#13](https://github.com/reductoai/reducto-node-sdk/issues/13)) ([283e8bc](https://github.com/reductoai/reducto-node-sdk/commit/283e8bc6ac41bff32d7b6747df25a323b46b9901))
* **api:** api update ([#9](https://github.com/reductoai/reducto-node-sdk/issues/9)) ([1c99e9b](https://github.com/reductoai/reducto-node-sdk/commit/1c99e9b555c0ffb3180cc4df26624bdc76765cef))
* **api:** manual updates ([#8](https://github.com/reductoai/reducto-node-sdk/issues/8)) ([1913549](https://github.com/reductoai/reducto-node-sdk/commit/191354923c5515897fe1e52d2e2430ffdb5514cf))
* **api:** update via SDK Studio ([#5](https://github.com/reductoai/reducto-node-sdk/issues/5)) ([09a1bd5](https://github.com/reductoai/reducto-node-sdk/commit/09a1bd5ab71e901777d67db4270bf0067f4bba8f))
* **api:** update via SDK Studio ([#7](https://github.com/reductoai/reducto-node-sdk/issues/7)) ([007fa96](https://github.com/reductoai/reducto-node-sdk/commit/007fa96888e54cfeac14138c7c664baf1b771216))


### Chores

* remove custom code ([924d95c](https://github.com/reductoai/reducto-node-sdk/commit/924d95c80e20d87696458092480433061238e5c6))
* update SDK settings ([#11](https://github.com/reductoai/reducto-node-sdk/issues/11)) ([9550f19](https://github.com/reductoai/reducto-node-sdk/commit/9550f19886b67fb960f23add9250d3a1008916ab))


### Documentation

* update URLs from stainlessapi.com to stainless.com ([#10](https://github.com/reductoai/reducto-node-sdk/issues/10)) ([bb7eb3e](https://github.com/reductoai/reducto-node-sdk/commit/bb7eb3e8a756364c7fb79479e1e0faa7dbf9327c))

## 0.1.0-alpha.1 (2025-02-25)

Full Changelog: [v0.0.1-alpha.0...v0.1.0-alpha.1](https://github.com/reductoai/reducto-node-sdk/compare/v0.0.1-alpha.0...v0.1.0-alpha.1)

### Features

* **api:** update via SDK Studio ([88816c6](https://github.com/reductoai/reducto-node-sdk/commit/88816c6a06f17ec3fe90f92bff6d21e121d2e7fb))
* **api:** update via SDK Studio ([ca39775](https://github.com/reductoai/reducto-node-sdk/commit/ca397759182a402c2f32e8cf32083c67feff12f3))


### Chores

* configure new SDK language ([f378270](https://github.com/reductoai/reducto-node-sdk/commit/f3782700dfc648a5666db385848f67b05e3792dc))
* go live ([#1](https://github.com/reductoai/reducto-node-sdk/issues/1)) ([f4e01df](https://github.com/reductoai/reducto-node-sdk/commit/f4e01df626ba339ae401266b6a1bc36ce9c5814e))
* update SDK settings ([#3](https://github.com/reductoai/reducto-node-sdk/issues/3)) ([c625ac0](https://github.com/reductoai/reducto-node-sdk/commit/c625ac060d8188276544e0a705a302253908cf26))
