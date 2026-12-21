# Production deployment checks

The Vercel project `structara/customer-discovery-platform-46xn` tracks `main` in `Linko-teq/customer-discovery-platform`. Verify the production domain at https://discovery.linkoteq.com/.

1. Check that the Git settings link points directly to https://github.com/Linko-teq/customer-discovery-platform.
2. Compare the pull request head with the Git-triggered preview. Verify the build status on the intended project, since repository status can include other integrations.
3. After merge, confirm that the production deployment source is Git and its revision matches the merge commit. Verify domain assignment and load the page before reporting success.
4. If the deployment does not appear, check the installation scope, branch tracking and ignored build rules. A manual deployment cannot confirm automatic triggering.

For recovery, check for intervening releases and restore the last verified deployment on the same project. Keep environment values and access tokens out of troubleshooting records.
