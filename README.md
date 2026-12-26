# RFCish Notes

A Hugo theme for quick notes and tips with the plain-text RFC look of [RFCish](https://github.com/6r3g/hugo-theme-rfcish).

...

Requires Hugo 0.158.0 or later (tested up to 0.170.1). The standard edition
is enough.

## Features

- todo

## Configuration

```toml
[params]
  description = "Shown in search engines"
  ShowThemeInfo = true              # "Powered by Hugo with RFCish-notes" in the footer
  # titleIcon = "index.png"         # small image before the site title
  # favicon = "/img/favicon.ico"
  showDescriptioninHome = false     # description instead of tags in the list
  hideAllTagsinHome = false         # no tag list on the home page
  imageMaxWidth = 1440              # wider images of assets/img are resized
  # toc = true                      # table of contents in every note
  # defaultCategories = ["other"]   # categories checked by default; default: all
  # marginNoteInd = "*"             # marker of margin notes
  # [params.headers]                # headers of the list, read by screen readers (default: from i18n)
  #   key = "Title"
  #   value = "Tags"

[markup.highlight]
  noClasses = false                 # the theme brings its own syntax colours
[markup.goldmark.parser]
  wrapStandAloneImageWithinParagraph = false   # images as numbered figures
[markup.goldmark.extensions.extras.mark]
  enable = true                     # ==highlight==

[taxonomies]
  tag = "tags"
  category = "categories"           # optional: see "Categories"

[permalinks]
  tags = "/tags/:slug/"
  categories = "/categories/:slug/"

[outputs]
  home = ["HTML", "RSS", "JSON"]    # JSON: index for the search field

[[menus.main]]
  name = "tags"
  pageRef = "/tags"
```

## Credits

- [hugo-index](https://github.com/adityatelange/hugo-index) by Aditya Telange (MIT): structure, table of notes, search
- [RFCish](https://github.com/6r3g/hugo-theme-rfcish) (MIT): look, render hooks, shortcodes
- [Tufte CSS](https://edwardtufte.github.io/tufte-css/) by Dave Liepmann (MIT): side notes and margin notes
- [IBM Plex Mono](https://github.com/IBM/plex) (SIL OFL 1.1), from the Fontsource builds
- [Fuse.js](https://www.fusejs.io/) 7.5.0 (Apache 2.0)
