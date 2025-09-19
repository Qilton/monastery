import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, MapPin, Search, Filter, Eye, Download, Share2, X } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ArchivePage() {
    const { id } = useParams();
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [selectedCentury, setSelectedCentury] = useState("all");

    const archives = [
        {
            id: 1,
            img: "https://www.lionsroar.com/wp-content/uploads/2024/02/sutra.jpg",
            title: "Ancient Buddhist Sutra",
            meta: "17th Century, Rumtek Monastery",
            text: "Sacred manuscript written in gold ink on traditional handmade paper, containing ancient Buddhist teachings and philosophical discussions on the nature of enlightenment.",
            category: "Manuscripts",
            century: "17th",
            monastery: "Rumtek Monastery",
            material: "Gold ink on handmade paper",
            dimensions: "35cm x 25cm",
            condition: "Excellent",
            description: "This extraordinary manuscript represents one of the finest examples of Buddhist scriptural preservation in Sikkim. Written in classical Tibetan script with gold ink, it contains core teachings from the Madhyamika philosophy. The text includes detailed commentaries on emptiness (śūnyatā) and the Middle Way path to enlightenment. Each page is meticulously crafted on traditional handmade paper, demonstrating the reverence with which these sacred texts were treated."
        },
        {
            id: 2,
            img: "https://m.media-amazon.com/images/I/61Rzj5Lf6hL._AC_SL500_.jpg",
            title: "Sacred Vajra Collection",
            meta: "18th Century, Pemayangtse Monastery",
            text: "Ornate bronze ritual objects with intricate carvings, used in traditional Buddhist ceremonies and meditation practices.",
            category: "Ritual Objects",
            century: "18th",
            monastery: "Pemayangtse Monastery",
            material: "Bronze with silver inlay",
            dimensions: "15cm length",
            condition: "Very Good",
            description: "This remarkable collection of vajras (thunderbolt scepters) represents the pinnacle of 18th-century Buddhist metalwork in the Himalayas. Each piece features intricate engravings depicting the eight auspicious symbols and mantras in Lantsa script. Used in tantric ceremonies, these vajras symbolize the indestructible nature of diamond and the irresistible force of thunderbolt. The silver inlay work demonstrates the sophisticated craftsmanship of monastery artisans."
        },
        {
            id: 3,
            img: "https://india.norbulingka.org/cdn/shop/files/THPGCB018-1.webp?v=1724755174&width=1200",
            title: "Thangka of Guru Padmasambhava",
            meta: "19th Century, Tashiding Monastery",
            text: "Exquisite silk appliqué thangka depicting the founder of Tibetan Buddhism in vivid colors and traditional iconography.",
            category: "Art & Paintings",
            century: "19th",
            monastery: "Tashiding Monastery",
            material: "Silk appliqué on cotton base",
            dimensions: "120cm x 80cm",
            condition: "Good",
            description: "This magnificent thangka portrays Guru Padmasambhava (Guru Rinpoche) in his wrathful form, surrounded by his eight manifestations. Created using the complex silk appliqué technique, where hundreds of silk pieces are meticulously cut and sewn to create the image. The work showcases the eight primary forms of Padmasambhava, each representing different aspects of his teachings. The rich symbolism includes the lotus throne representing purity, the ceremonial dress indicating royal dharma, and the sacred implements showing mastery over worldly and spiritual realms."
        },
        {
            id: 4,
            img: "https://cdn.kastatic.org/ka-perseus-images/87b0c6f9d189beaa8e861413bea1b63da628ea89.jpg",
            title: "Ancient Prayer Wheels",
            meta: "16th Century, Enchey Monastery",
            text: "Hand-carved wooden prayer wheels with metal cylinders containing sacred mantras.",
            category: "Ritual Objects",
            century: "16th",
            monastery: "Enchey Monastery",
            material: "Carved wood and copper",
            dimensions: "Various sizes: 10-30cm height",
            condition: "Restored",
            description: "These prayer wheels represent some of the oldest surviving examples of Sikkimese Buddhist craftsmanship. Each wheel contains thousands of printed mantras, primarily 'Om Mani Padme Hum'. The intricate wood carving depicts protective deities and auspicious symbols. When spun, each rotation is believed to have the same spiritual benefit as reciting all the mantras contained within."
        },
        {
            id: 5,
            img: "https://cdn.exoticindia.com/images/products/thumbnails/t800x600/sculpture-2019/zen655.jpg",
            title: "Ceremonial Singing Bowls",
            meta: "18th Century, Ralang Monastery",
            text: "Bronze singing bowls used in meditation and ceremonial practices.",
            category: "Ritual Objects",
            century: "18th",
            monastery: "Ralang Monastery",
            material: "Seven-metal bronze alloy",
            dimensions: "15-25cm diameter",
            condition: "Excellent",
            description: "These singing bowls are crafted from a traditional seven-metal alloy including gold, silver, copper, tin, lead, iron, and mercury. Each bowl produces unique harmonic frequencies used to induce meditative states and mark ceremonial transitions. The engravings around the rim contain mantras and sacred symbols that enhance their spiritual significance during ritual use."
        }
    ];

    const categories = ["all", "Manuscripts", "Ritual Objects", "Art & Paintings"];
    const centuries = ["all", "16th", "17th", "18th", "19th"];

    const filteredArchives = archives.filter(item => {
        const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.text.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
        const matchesCentury = selectedCentury === "all" || item.century === selectedCentury;
        return matchesSearch && matchesCategory && matchesCentury;
    });

    const selectedArchive = id ? archives.find(item => item.id === parseInt(id)) : null;

    // Share functionality
    const shareArchive = async (archive) => {
        const shareData = {
            title: `${archive.title} - Sacred Digital Archive`,
            text: `Discover this amazing artifact: ${archive.title} from ${archive.monastery}. ${archive.text}`,
            url: window.location.href
        };

        if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
            try {
                await navigator.share(shareData);
            } catch (error) {
                if (error.name !== 'AbortError') {
                    fallbackShare(archive);
                }
            }
        } else {
            fallbackShare(archive);
        }
    };

    // Fallback share options
    const fallbackShare = (archive) => {
        const shareText = `Check out this amazing artifact: ${archive.title} from ${archive.monastery} - ${window.location.href}`;

        // Create a temporary share modal or copy to clipboard
        if (navigator.clipboard) {
            navigator.clipboard.writeText(shareText).then(() => {
                // Show success message
                showNotification('Link copied to clipboard!', 'success');
            }).catch(() => {
                // Fallback to social media sharing
                openSocialShare(archive);
            });
        } else {
            openSocialShare(archive);
        }
    };

    // Social media sharing
    const openSocialShare = (archive) => {
        const shareText = encodeURIComponent(`Discover this amazing artifact: ${archive.title} from ${archive.monastery}`);
        const shareUrl = encodeURIComponent(window.location.href);

        const shareOptions = [
            {
                name: 'Twitter',
                url: `https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`,
                color: 'bg-blue-500'
            },
            {
                name: 'Facebook',
                url: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
                color: 'bg-blue-600'
            },
            {
                name: 'WhatsApp',
                url: `https://wa.me/?text=${shareText} ${shareUrl}`,
                color: 'bg-green-500'
            },
            {
                name: 'LinkedIn',
                url: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`,
                color: 'bg-blue-700'
            }
        ];

        // Create and show share modal
        showShareModal(shareOptions, archive);
    };

    // Download functionality
    const downloadArchive = async (archive) => {
        try {
            // Show loading state
            showNotification('Preparing download...', 'info');

            // Create metadata as text file content
            const metadata = `${archive.title}
Monastery: ${archive.monastery}
Period: ${archive.century}
Category: ${archive.category}
Location: ${archive.district}

Description:
${archive.text}

Historical Context:
${archive.description}

---
Downloaded from Sacred Digital Archive
${new Date().toLocaleDateString()}`;

            // Try to download image first
            try {
                const response = await fetch(archive.img);
                const blob = await response.blob();

                // Create download link for image
                const imageUrl = window.URL.createObjectURL(blob);
                const imageLink = document.createElement('a');
                imageLink.href = imageUrl;

                // Generate filename for image
                const imageFilename = `${archive.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_${archive.century}century.jpg`;
                imageLink.download = imageFilename;

                // Create metadata file
                const metadataBlob = new Blob([metadata], { type: 'text/plain' });
                const metadataUrl = window.URL.createObjectURL(metadataBlob);
                const metadataLink = document.createElement('a');
                metadataLink.href = metadataUrl;
                metadataLink.download = `${archive.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_info.txt`;

                // Trigger downloads
                document.body.appendChild(imageLink);
                document.body.appendChild(metadataLink);

                imageLink.click();
                setTimeout(() => metadataLink.click(), 100); // Small delay to avoid blocking

                document.body.removeChild(imageLink);
                document.body.removeChild(metadataLink);

                // Clean up
                window.URL.revokeObjectURL(imageUrl);
                window.URL.revokeObjectURL(metadataUrl);

                showNotification('Download complete! Check your downloads folder.', 'success');
            } catch (fetchError) {
                // If image fetch fails, still download metadata
                const metadataBlob = new Blob([metadata], { type: 'text/plain' });
                const metadataUrl = window.URL.createObjectURL(metadataBlob);
                const metadataLink = document.createElement('a');
                metadataLink.href = metadataUrl;
                metadataLink.download = `${archive.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_info.txt`;

                document.body.appendChild(metadataLink);
                metadataLink.click();
                document.body.removeChild(metadataLink);
                window.URL.revokeObjectURL(metadataUrl);

                showNotification('Metadata downloaded. Image download failed due to CORS restrictions.', 'info');
            }
        } catch (error) {
            console.error('Download failed:', error);
            showNotification('Download failed. Please try again.', 'error');
        }
    };

    // Notification system
    const [notifications, setNotifications] = useState([]);
    const [shareModalOpen, setShareModalOpen] = useState(false);
    const [shareOptions, setShareOptions] = useState([]);

    const showNotification = (message, type) => {
        const id = Date.now();
        const notification = { id, message, type };
        setNotifications(prev => [...prev, notification]);

        // Auto remove after 3 seconds
        setTimeout(() => {
            setNotifications(prev => prev.filter(n => n.id !== id));
        }, 3000);
    };

    const showShareModal = (options, archive) => {
        setShareOptions(options);
        setShareModalOpen(true);
    };

    if (selectedArchive) {
        return (
            <div className="min-h-screen bg-slate-50">
                <Navbar />
                <div className="pt-20">
                    {/* Back Navigation */}
                    <div className="container mx-auto px-6 py-6">
                        <Link
                            to="/archive"
                            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors"
                        >
                            <ArrowLeft size={20} />
                            <span>Back to Archive</span>
                        </Link>
                    </div>

                    {/* Detailed View */}
                    <div className="container mx-auto px-6 pb-20">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                            {/* Image */}
                            <div className="relative">
                                <img
                                    src={selectedArchive.img}
                                    alt={selectedArchive.title}
                                    className="w-full h-96 lg:h-[600px] object-cover rounded-3xl shadow-2xl"
                                />
                                <div className="absolute top-4 right-4 flex gap-2">
                                    <button
                                        onClick={() => shareArchive(selectedArchive)}
                                        className="bg-white/90 backdrop-blur-sm p-2 rounded-lg shadow-sm hover:bg-white transition-colors"
                                        title="Share this artifact"
                                    >
                                        <Share2 size={20} className="text-slate-600" />
                                    </button>
                                    <button
                                        onClick={() => downloadArchive(selectedArchive)}
                                        className="bg-white/90 backdrop-blur-sm p-2 rounded-lg shadow-sm hover:bg-white transition-colors"
                                        title="Download this image"
                                    >
                                        <Download size={20} className="text-slate-600" />
                                    </button>
                                </div>
                            </div>

                            {/* Details */}
                            <div>
                                <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium mb-4">
                                    <Calendar size={16} />
                                    {selectedArchive.meta}
                                </div>

                                <h1 className="text-4xl font-bold text-slate-800 mb-6">
                                    {selectedArchive.title}
                                </h1>

                                <div className="space-y-6">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-white p-4 rounded-xl border border-slate-200">
                                            <h4 className="font-semibold text-slate-700 mb-2">Category</h4>
                                            <p className="text-slate-600">{selectedArchive.category}</p>
                                        </div>
                                        <div className="bg-white p-4 rounded-xl border border-slate-200">
                                            <h4 className="font-semibold text-slate-700 mb-2">Period</h4>
                                            <p className="text-slate-600">{selectedArchive.century} Century</p>
                                        </div>
                                        <div className="bg-white p-4 rounded-xl border border-slate-200">
                                            <h4 className="font-semibold text-slate-700 mb-2">Material</h4>
                                            <p className="text-slate-600">{selectedArchive.material}</p>
                                        </div>
                                        <div className="bg-white p-4 rounded-xl border border-slate-200">
                                            <h4 className="font-semibold text-slate-700 mb-2">Condition</h4>
                                            <p className="text-slate-600">{selectedArchive.condition}</p>
                                        </div>
                                    </div>

                                    <div className="bg-white p-6 rounded-xl border border-slate-200">
                                        <h4 className="font-semibold text-slate-700 mb-3">Location</h4>
                                        <div className="flex items-center gap-2 text-slate-600">
                                            <MapPin size={18} />
                                            <span>{selectedArchive.monastery}</span>
                                        </div>
                                    </div>

                                    <div className="bg-white p-6 rounded-xl border border-slate-200">
                                        <h4 className="font-semibold text-slate-700 mb-3">Dimensions</h4>
                                        <p className="text-slate-600">{selectedArchive.dimensions}</p>
                                    </div>

                                    <div className="bg-white p-6 rounded-xl border border-slate-200">
                                        <h4 className="font-semibold text-slate-700 mb-3">Description</h4>
                                        <p className="text-slate-600 leading-relaxed">{selectedArchive.description}</p>
                                    </div>

                                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition-colors font-medium flex items-center justify-center gap-2">
                                        <Eye size={20} />
                                        View in Virtual Gallery
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar />
            <div className="pt-20">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
                    <div className="container mx-auto px-6 text-center">
                        <h1 className="text-5xl font-bold mb-6">Sacred Digital Archive</h1>
                        <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                            Explore our comprehensive collection of digitally preserved artifacts, manuscripts, and cultural treasures from Sikkim's monasteries
                        </p>
                    </div>
                </div>

                {/* Filters */}
                <div className="container mx-auto px-6 py-8">
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mb-8">
                        <div className="flex flex-wrap gap-6 items-center">
                            {/* Search */}
                            <div className="relative flex-1 min-w-64">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                                <input
                                    type="text"
                                    placeholder="Search artifacts..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            {/* Category Filter */}
                            <select
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            >
                                {categories.map(category => (
                                    <option key={category} value={category}>
                                        {category === "all" ? "All Categories" : category}
                                    </option>
                                ))}
                            </select>

                            {/* Century Filter */}
                            <select
                                value={selectedCentury}
                                onChange={(e) => setSelectedCentury(e.target.value)}
                                className="px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            >
                                {centuries.map(century => (
                                    <option key={century} value={century}>
                                        {century === "all" ? "All Periods" : `${century} Century`}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Results */}
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold text-slate-800">
                            Archive Collection ({filteredArchives.length} items)
                        </h2>
                    </div>

                    {/* Archive Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredArchives.map((item, index) => (
                            <Link
                                key={item.id}
                                to={`/archive/${item.id}`}
                                className="group bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-200/50 hover:border-blue-200"
                            >
                                {/* Image */}
                                <div className="h-48 overflow-hidden relative">
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-slate-700">
                                        {item.century} Century
                                    </div>
                                </div>

                                <div className="p-6">
                                    <div className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium mb-3">
                                        {item.category}
                                    </div>

                                    <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                                        {item.title}
                                    </h3>

                                    <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
                                        <MapPin size={14} />
                                        <span>{item.monastery}</span>
                                    </div>

                                    <p className="text-slate-600 leading-relaxed mb-4 line-clamp-3">
                                        {item.text}
                                    </p>

                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium text-slate-500">
                                            Condition: {item.condition}
                                        </span>
                                        <div className="bg-slate-100 group-hover:bg-blue-100 text-slate-600 group-hover:text-blue-700 px-4 py-2 rounded-lg transition-colors text-sm font-medium">
                                            View Details →
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {filteredArchives.length === 0 && (
                        <div className="text-center py-20">
                            <div className="w-24 h-24 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Search className="w-12 h-12 text-slate-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-800 mb-2">No artifacts found</h3>
                            <p className="text-slate-600">Try adjusting your search terms or filters.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Notification System */}
            <div className="fixed top-4 right-4 z-50 space-y-2">
                {notifications.map(notification => (
                    <div
                        key={notification.id}
                        className={`px-4 py-3 rounded-lg shadow-lg text-white font-medium transform transition-all duration-300 ${notification.type === 'success' ? 'bg-green-500' :
                                notification.type === 'error' ? 'bg-red-500' :
                                    notification.type === 'info' ? 'bg-blue-500' : 'bg-gray-500'
                            }`}
                    >
                        {notification.message}
                    </div>
                ))}
            </div>

            {/* Share Modal */}
            {shareModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl p-6 max-w-md w-full">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-xl font-bold text-slate-800">Share Artifact</h3>
                            <button
                                onClick={() => setShareModalOpen(false)}
                                className="p-1 hover:bg-slate-100 rounded-lg transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>
                        <div className="space-y-3">
                            {shareOptions.map((option, index) => (
                                <button
                                    key={index}
                                    onClick={() => {
                                        window.open(option.url, '_blank', 'width=600,height=400');
                                        setShareModalOpen(false);
                                    }}
                                    className={`w-full flex items-center gap-3 px-4 py-3 ${option.color} text-white rounded-lg hover:opacity-90 transition-opacity`}
                                >
                                    <span className="font-medium">{option.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
}
