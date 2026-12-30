const links = ['Cães', 'Gatos', 'Outros pets', 'Serviços', 'Marcas', 'Ofertas']

export default function Header({ search, setSearch }) {
    return (
        <header className="header">
            <div className="wrap bar">
                <a href="#" className="logo">ShopVet</a>
                <input 
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Buscar produtos"
                    aria-label="Buscar produtos"
                />
                <span>♡ 0</span>
                <span>🛒 0</span>
            </div>
            <nav className="wrap">
                {links.map((link) => (
                    <a key={link} href="#">{link}</a>
                ))}
            </nav>
        </header>
    )
}