/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */

// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    'intro', // Keep the existing intro
    {
      type: 'category',
      label: 'Book Modules',
      items: [
        'modules/module1_ros2',
        'modules/module2_simulation',
        'modules/module3_locomotion',
        'modules/module4_vla_models',
      ],
    },
  ],
};

module.exports = sidebars;
