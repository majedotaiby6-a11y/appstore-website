# AppStore Git & GitHub Lab — Individual Work Note

## Project

Repository: https://github.com/majedotaiby6-a11y/appstore-website

The site includes a home page, a five-app product listing, a contact page, shared responsive CSS, and a small contact-form interaction. The form is a front-end demo and does not send data.

## Work organization

I completed the work as one contributor, as permitted for this lab. I used `feature/<name>` branches for the home, product, contact, and header changes, then merged them to `main`. The commits, branches, and release tag are genuine work from this account. There was no second author, peer review, or external approval; no such activity is represented as completed.

## Merge conflict

Two header-change branches were started from the same earlier `main` commit. One changed the hero heading to “Welcome to the Best AppStore Online” and the other changed that same line to “Welcome to Our Amazing AppStore”. When the second branch merged the updated `main`, Git reported a content conflict in `index.html` because both branches changed the same line. I removed the conflict markers and combined the wording as “Welcome to Our Amazing AppStore Online”, staged the file, committed the resolution, and merged the branch.

## Review and learning

I reviewed the navigation links, page structure, consistency of the shared navigation, and the form's demo-only behavior myself. In a two-person team, a second contributor would give independent feedback and approve the pull requests. This exercise shows why Git cannot infer which of two valid edits to the same line should win: a person has to choose and record the final version.

## Evidence and deployment

Use the repository's branch list, commit graph, and `v1.0.0` tag as Git history evidence. A terminal screenshot of the conflict was not captured in this individual run. GitHub Pages will be enabled after the project files reach the repository; the published URL should be recorded here once deployment completes.
