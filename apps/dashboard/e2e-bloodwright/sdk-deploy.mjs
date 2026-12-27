// SPDX-License-Identifier: FSL-1.1-Apache-2.0
//
// Deploys a directory with the built @dropway/sdk and prints what came of it as JSON.
// sdk_tests.blood runs it: node sdk-deploy.mjs <slug> <directory>, with the key in
// DROPWAY_API_KEY and the API in DROPWAY_API.

import { Dropway } from "../../../packages/sdk/dist/index.js";

const [slug, dir] = process.argv.slice(2);
const dw = new Dropway({
  apiKey: process.env.DROPWAY_API_KEY,
  baseUrl: process.env.DROPWAY_API,
});
const site = await dw.sites.create({ slug });
const deploy = await dw.sites.deploy(site.id, { dir });
const fetched = await dw.sites.get(site.id);
console.log(
  JSON.stringify({
    published: deploy.published,
    liveUrl: deploy.liveUrl ?? "",
    versionId: deploy.versionId ?? "",
    filesUploaded: deploy.filesUploaded,
    currentVersionId: fetched.current_version_id ?? "",
  }),
);
