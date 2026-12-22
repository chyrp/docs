---
title: Report a security problem
description: Report a vulnerability in Chyrp privately through GitHub, and what happens from your report to the fix and the advisory.
checked: 2.19.0
---

# Report a security problem

If you find a way to attack a Chyrp site, such as running code on the server, reading data you shouldn't, or acting as another user, report it privately. A public issue, forum post or pull request shows the problem to everyone before sites can be protected.

## Report it

1. Upgrade to the latest Chyrp release, if you can, and check that the problem is still there. Security fixes are made for the latest 2.x release only.
2. Go to the [chyrp/chyrp repository](https://github.com/chyrp/chyrp) on GitHub, open **Security**, and click **Report a vulnerability**. The direct address is <https://github.com/chyrp/chyrp/security/advisories/new>.
3. Describe the problem:
    - the Chyrp version, and the PHP version, database and web server if they matter,
    - the steps that show it, or a proof of concept,
    - what an attacker can gain.
4. Submit the report.

You need a GitHub account. Only Chyrp's maintainers can see the report.

## What happens next

The maintainers reply in the report and work on a fix in private. The fix comes out in a new release, together with a public advisory that describes the problem. You're credited in the advisory unless you'd rather not be.

Published advisories are listed on the repository's [Security advisories](https://github.com/chyrp/chyrp/security/advisories) page, and the release notes link to them.

## Not a security problem?

- A bug that isn't a security problem goes into [Chyrp's issues](https://github.com/chyrp/chyrp/issues). See [Get help](../start/get-help.md#report-a-bug).
- A problem in a module, feather or theme that didn't come with Chyrp goes to its author.
- For questions about keeping your own site safe, see [Keep your site safe](keep-your-site-safe.md), or ask in the [Chyrp forum](https://chyrp.net/discuss/).
