module.exports = {
  title: "Salesforce Interview Master Guide",
  tagline: "A practical guide to Salesforce interview preparation",
  url: "https://amar-kumar9.github.io",
  baseUrl: "/salesforce-interview-master-guide/",
  organizationName: "Amar-kumar9",
  projectName: "salesforce-interview-master-guide",
  onBrokenLinks: "throw",
  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: require.resolve("./sidebars.js"),
        },
        blog: false,
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
      },
    ],
  ],
  themeConfig: {
    navbar: {
      title: "Salesforce Interview Guide",
      items: [
        {
          type: "docSidebar",
          sidebarId: "tutorialSidebar",
          position: "left",
          label: "Study Guide",
        },
        {
          href: "https://github.com/Amar-kumar9/salesforce-interview-master-guide",
          label: "GitHub",
          position: "right",
        },
      ],
    },
  },
};
