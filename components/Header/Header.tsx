import Link from 'next/link';
import css from './Header.module.css';
const Header = () => {
  return (
    <div className={css['header']}>
          <nav className={css['nav']}>
              <ul className={css['menu']}>
                  <li className={css['item']}>
                      <Link className={css['link']} href='/users'>
                      Users
                      </Link>
                  </li>
                  <li className={css['item']}>
                      <Link className={css['link']} href='/movies'>
                      Movies
                      </Link>
                  </li>
                  <li className={css['item']}>
                      <Link className={css['link']} href='/counter'>
                      Counter
                      </Link>
                  </li>
                  <li className={css['item']}>
                      <Link className={css['link']} href='/cars'>
                      Cars
                      </Link>
                  </li>
                  <li className={css['item']}>
                      <Link className={css['link']} href='/profile'>
                      Profile
                      </Link>
                  </li>
                  <li className={css['item']}>
                      <Link className={css['link']} href='/updates'>
                      Updates
                      </Link>
                  </li>
                  <li className={css['item']}>
                      <Link className={css['link']} href='/todos'>
                      Todos
                      </Link>
                  </li>
                  <li className={css['item']}>
                      <Link className={css['link']} href='/songs'>
                      Songs
                      </Link>
                  </li>
              </ul>
      </nav>
    </div>
  );
};

export default Header;

