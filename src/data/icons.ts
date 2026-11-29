// The site's icons: filled icons from Reicon (reicon.dev, MIT licence), turned
// into SVG markup while the site is built. To use another one, import it here
// and add it to the list.
import Check from 'reicon/icons/Check';
import ChevronLeft from 'reicon/icons/ChevronLeft';
import ChevronRight from 'reicon/icons/ChevronRight';
import Copy from 'reicon/icons/Copy';
import DocumentText from 'reicon/icons/DocumentText';
import Download from 'reicon/icons/Download';
import Element3 from 'reicon/icons/Element3';
import Expand from 'reicon/icons/Expand';
import Card from 'reicon/icons/Card';
import Home from 'reicon/icons/Home';
import Key from 'reicon/icons/Key';
import Lock2 from 'reicon/icons/Lock2';
import Logout from 'reicon/icons/Logout';
import MagicStar from 'reicon/icons/MagicStar';
import Menu2 from 'reicon/icons/Menu2';
import Plug from 'reicon/icons/Plug';
import Search from 'reicon/icons/Search';
import Crown from 'reicon/icons/Crown';
import Users from 'reicon/icons/Users';

const icons = {
  check: Check,
  left: ChevronLeft,
  right: ChevronRight,
  copy: Copy,
  doc: DocumentText,
  download: Download,
  grid: Element3,
  expand: Expand,
  card: Card,
  home: Home,
  key: Key,
  lock: Lock2,
  out: Logout,
  skills: MagicStar,
  menu: Menu2,
  plug: Plug,
  search: Search,
  crown: Crown,
  people: Users,
};

export type IconName = keyof typeof icons;

/** The SVG markup for an icon, for use with set:html. It takes the text colour around it. */
export const icon = (name: IconName, size = 16, className = '') =>
  icons[name].toSvg({ weight: 'Filled', size, className, attrs: { 'aria-hidden': 'true' } });
