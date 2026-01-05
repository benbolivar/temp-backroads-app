const PageLink = ({link, itemClass}) => {
    return (
        <li key={link.id}>
            {/* <a href={href} className='nav-link'> */}
            <a href={link.href} className={itemClass}>
                {/* <a {...link} className='nav-link'> */} {link.text}
            </a>
        </li>
    );
};
export default PageLink;
