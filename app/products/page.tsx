import Link from 'next/link';


const catalogItems = [
    {
        id: "ats-100a",
        name: "Automatic Transfer Switch - 100A",
        category: "ATS & MTS",
        description: "Microprocessor-based ATS panel ensuring seamless power transition for critical industrial loads.",
        voltage: "415V AC",
    },
    {
        id: "mts-250a",
        name: "Manual Transfer Switch - 250A",
        category: "ATS & MTS",
        description: "Heavy-duty manual changeover switch built for rugged factory environments.",
        voltage: "415V AC",
    },
    {
        id: "dm-vaf",
        name: "VAF Digital Meter",
        category: "Digital Meters",
        description: "Intelligent three-phase digital meter for monitoring Voltage, Current, and Frequency.",
        voltage: "Universal",
    },
    {
        id: "sg-mccb",
        name: "MCCB Distribution Panel",
        category: "Switchgears",
        description: "High-capacity molded case circuit breaker panel for heavy machinery protection.",
        voltage: "Upto 1000V",
    },
];

export default function ProductsPage() {
    return (
        <div className="w-full max-w-7xl mx-auto px-6 py-16">


            <div className="mb-12 border-b border-apple-border/60 pb-8">
                <h1 className="text-4xl font-bold text-apple-text tracking-tight mb-4">
                    Product Catalog
                </h1>
                <p className="text-gray-500 text-lg max-w-2xl">
                    Browse our complete range of precision electrical components. Select a product to view technical specifications, datasheets, and request a quote.
                </p>
            </div>


            <div className="flex gap-4 mb-10 overflow-x-auto pb-2">
                <button className="px-5 py-2 bg-apple-text text-white text-sm font-medium rounded-full">All Products</button>
                <button className="px-5 py-2 bg-apple-bg text-apple-text border border-apple-border/50 text-sm font-medium rounded-full hover:bg-gray-200 transition">ATS & MTS</button>
                <button className="px-5 py-2 bg-apple-bg text-apple-text border border-apple-border/50 text-sm font-medium rounded-full hover:bg-gray-200 transition">Digital Meters</button>
                <button className="px-5 py-2 bg-apple-bg text-apple-text border border-apple-border/50 text-sm font-medium rounded-full hover:bg-gray-200 transition">Switchgears</button>
            </div>


            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {catalogItems.map((item) => (
                    <Link
                        href={`/products/${item.id}`}
                        key={item.id}
                        className="group flex flex-col p-6 rounded-2xl bg-white border border-apple-border/50 hover:shadow-lg hover:border-apple-border transition-all duration-300"
                    >

                        <div className="w-full h-48 bg-apple-bg rounded-xl mb-6 flex items-center justify-center text-gray-400 group-hover:bg-gray-200 transition-colors">
                            <span className="text-sm font-medium">Image: {item.name}</span>
                        </div>


                        <div className="flex flex-col flex-grow">
              <span className="text-xs font-semibold text-axon-red tracking-wider uppercase mb-2">
                {item.category}
              </span>
                            <h2 className="text-xl font-semibold text-apple-text mb-2">
                                {item.name}
                            </h2>
                            <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                                {item.description}
                            </p>


                            <div className="mt-auto pt-4 border-t border-apple-border/40 flex justify-between items-center">
                                <span className="text-sm font-medium text-gray-600">{item.voltage}</span>
                                <span className="text-apple-blue text-sm font-medium group-hover:underline">View Specs &rarr;</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

        </div>
    );
}