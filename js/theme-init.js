document.write(
  localStorage.getItem("styles-theme") === "dark"
    ? '<link id="theme-stylesheet" rel="stylesheet" href="css/blacktheme.css">'
    : '<link id="theme-stylesheet" rel="stylesheet" href="css/styles.css">',
);
