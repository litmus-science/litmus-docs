import React from 'react'
import { DocsThemeConfig } from 'nextra-theme-docs'

const config: DocsThemeConfig = {
  logo: <span style={{ fontWeight: 700 }}>Litmus Science</span>,
  project: {
    link: 'https://github.com/litmus-science/litmus-project',
  },
  docsRepositoryBase: 'https://github.com/litmus-science/litmus-docs/tree/main',
  footer: {
    text: `${new Date().getFullYear()} Litmus Science. Apache 2.0 License.`,
  },
  head: (
    <>
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="description" content="Litmus Science - Lab Execution for AI-Driven Science" />
      <meta name="og:title" content="Litmus Science Documentation" />
    </>
  ),
  useNextSeoProps() {
    return {
      titleTemplate: '%s – Litmus Science'
    }
  },
  sidebar: {
    defaultMenuCollapseLevel: 1,
    toggleButton: true,
  },
  toc: {
    backToTop: true,
  },
  editLink: {
    text: 'Edit this page on GitHub',
  },
  feedback: {
    content: 'Question? Give us feedback →',
    labels: 'feedback',
  },
  navigation: {
    prev: true,
    next: true,
  },
  primaryHue: 200,
  primarySaturation: 80,
}

export default config
