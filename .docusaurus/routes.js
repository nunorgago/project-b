import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/project-b/__docusaurus/debug',
    component: ComponentCreator('/project-b/__docusaurus/debug', '8a9'),
    exact: true
  },
  {
    path: '/project-b/__docusaurus/debug/config',
    component: ComponentCreator('/project-b/__docusaurus/debug/config', '3be'),
    exact: true
  },
  {
    path: '/project-b/__docusaurus/debug/content',
    component: ComponentCreator('/project-b/__docusaurus/debug/content', '133'),
    exact: true
  },
  {
    path: '/project-b/__docusaurus/debug/globalData',
    component: ComponentCreator('/project-b/__docusaurus/debug/globalData', '6b8'),
    exact: true
  },
  {
    path: '/project-b/__docusaurus/debug/metadata',
    component: ComponentCreator('/project-b/__docusaurus/debug/metadata', '4b9'),
    exact: true
  },
  {
    path: '/project-b/__docusaurus/debug/registry',
    component: ComponentCreator('/project-b/__docusaurus/debug/registry', 'acd'),
    exact: true
  },
  {
    path: '/project-b/__docusaurus/debug/routes',
    component: ComponentCreator('/project-b/__docusaurus/debug/routes', '0a2'),
    exact: true
  },
  {
    path: '/project-b/',
    component: ComponentCreator('/project-b/', '5fe'),
    routes: [
      {
        path: '/project-b/',
        component: ComponentCreator('/project-b/', '505'),
        routes: [
          {
            path: '/project-b/',
            component: ComponentCreator('/project-b/', '2d5'),
            routes: [
              {
                path: '/project-b/deployment',
                component: ComponentCreator('/project-b/deployment', 'bcb'),
                exact: true,
                sidebar: "docsSidebar"
              },
              {
                path: '/project-b/setup',
                component: ComponentCreator('/project-b/setup', 'ba7'),
                exact: true,
                sidebar: "docsSidebar"
              },
              {
                path: '/project-b/stack',
                component: ComponentCreator('/project-b/stack', '8da'),
                exact: true,
                sidebar: "docsSidebar"
              },
              {
                path: '/project-b/',
                component: ComponentCreator('/project-b/', '318'),
                exact: true,
                sidebar: "docsSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
