import React from 'react';
import css from './updates.module.css';
import Link from 'next/link';
interface LayoutProps{
  children: React.ReactNode,
  news: React.ReactNode,
  users: React.ReactNode,
}
const Layout = ({children, news, users}:LayoutProps) => {
  return (
    <div className={css['layout']}>
      <ul>
        <li>
          <Link href={'/updates'}>All</Link>
        </li>
        <li>
          <Link href={'/updates/popular'}>Popular</Link>
        </li>
        <li>
          <Link href={'/updates/discount'}>Discount</Link>
        </li>
      </ul>
      {children}
      {news}
      {users}
    </div>
  );
};

export default Layout;