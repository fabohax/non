import React from 'react';
import Head from 'next/head';
import GridPage from './GridPage';
import storefront from '../../config/storefront.json';

export default function AppsPage({ beforeGrid = null, title = `Catalog | ${storefront.name}` }) {
  return <GridPage title={title} top={beforeGrid} />;
}
