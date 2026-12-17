# AppStore Git & GitHub Lab — Individual Work Note

## Project

Repository: https://github.com/majedotaiby6-a11y/appstore-website
Published site: https://majedotaiby6-a11y.github.io/appstore-website/
Release tag: `v1.0.0`

The site includes the home, products, and contact pages, responsive shared styling, and a front-end demo contact form (it does not send data). The contact form includes a required topic selector.

## GitHub work

This lab was completed by one contributor, as permitted by the instructor. Four issues were created: [#1 Home Page](https://github.com/majedotaiby6-a11y/appstore-website/issues/1), [#2 Product Page](https://github.com/majedotaiby6-a11y/appstore-website/issues/2), [#3 Contact Page and Form](https://github.com/majedotaiby6-a11y/appstore-website/issues/3), and [#4 Styling and Navigation](https://github.com/majedotaiby6-a11y/appstore-website/issues/4).

Three genuine pull requests were created and merged: [#5 Improve keyboard focus visibility](https://github.com/majedotaiby6-a11y/appstore-website/pull/5), [#6 Add Budget Bloom to app collection](https://github.com/majedotaiby6-a11y/appstore-website/pull/6), and [#7 Add topic selection to contact form](https://github.com/majedotaiby6-a11y/appstore-website/pull/7). Each includes a transparent self-review note. No second author, independent peer review, or external approval is claimed.

## Merge conflict

Two header-change branches were started from the same earlier `main` commit. One changed the hero heading to “Welcome to the Best AppStore Online” and the other changed that same line to “Welcome to Our Amazing AppStore”. When the second branch merged the updated `main`, Git reported a content conflict in `index.html` because both branches changed the same line. I removed the conflict markers and combined the wording as “Welcome to Our Amazing AppStore Online”, staged the file, committed the resolution, and merged the branch.

## Review and evidence

I checked the navigation links, page structure, shared styling, topic selector label and required behavior, and the form's demo-only behavior. GitHub Pages was enabled from the `main` branch root, and the published home page was opened successfully. The repository's branch list, commit graph, Issues, merged PRs, and `v1.0.0` tag provide the GitHub evidence. A terminal screenshot of the conflict was not captured.