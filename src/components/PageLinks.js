import {pageLinks} from '../data';
import PageLink from './PageLink';

const PageLinks = ({parentClass, itemClass}) => {
    return (
        // <ul className='nav-links' id='nav-links'>
        <ul className={parentClass} id='nav-links'>
            {pageLinks.map((link) => {
                return (
                    <PageLink key={link.id} link={link} itemClass={itemClass} />

                    // <li key={id}>
                    //     {/* <a href={href} className='nav-link'> */}
                    //     <a href={href} className={itemClass}>
                    //         {/* <a {...link} className='nav-link'> */} {text}
                    //     </a>
                    // </li>
                );
            })}
        </ul>
    );
};
export default PageLinks;
