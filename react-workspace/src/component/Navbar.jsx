import { useState } from "react"

export default function Navbar(){
    const [isMobileMenuOpen, setisMobileMenuOpen] =useState(false);
    return (
        <nav className="navbar">
            <ul>
                <li><a href="#Home">Home</a></li>
                <li><a href="#Products">Products</a></li>
                <li><a href="#About">About</a></li>
                <li><a href="#Contact">Contact</a></li>
            </ul>
            {/* <!-- Mobile Menu --> */}
                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden text-gray-700"
                    >
                        {isMobileMenuOpen ? "✕" : "☰"}
                    </button>

                    {/* Mobile Menu */}
                    {isMobileMenuOpen && (
                        <div className="md:hidden border-t border-gray-200 mt-2 w-full absolute bg-white left-0 top-16 shadow-lg">
                            <a
                                href="#products"
                                className="block px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition-colors duration-200"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <i className="fas fa-boxes mr-2"></i>
                                Products
                            </a>

                            <a
                                href="#add-product"
                                className="block px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition-colors duration-200"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <i className="fas fa-plus mr-2"></i>
                                Add Product
                            </a>
                        </div>
                    )}
        </nav>
    )
}