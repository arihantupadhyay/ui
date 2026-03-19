import React from 'react'

const Footer = () => {
    return (
        <>
            <div className="w-full bg-gray-900 px-4 text-white pt-8 flex flex-col md:flex-row flex-wrap justify-between md:px-12">
                <footer class="bg-gray-900 text-gray-300">
                    <div class="max-w-7xl mx-auto px-6 py-10">

                        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">


                            <div>
                                <h2 class="text-xl font-semibold text-white mb-3">MyWebsite</h2>
                                <p class="text-sm text-gray-400">
                                    Building modern web experiences with clean design and fast performance.
                                </p>
                            </div>


                            <div>
                                <h3 class="text-lg font-semibold text-white mb-3">Quick Links</h3>
                                <ul class="space-y-2">
                                    <li><a href="#" class="hover:text-white">Home</a></li>
                                    <li><a href="#" class="hover:text-white">About</a></li>
                                    <li><a href="#" class="hover:text-white">Services</a></li>
                                    <li><a href="#" class="hover:text-white">Contact</a></li>
                                </ul>
                            </div>


                            <div>
                                <h3 class="text-lg font-semibold text-white mb-3">Follow Us</h3>
                                <div class="flex space-x-4">
                                    <a href="#" class="hover:text-white">Facebook</a>
                                    <a href="#" class="hover:text-white">Twitter</a>
                                    <a href="#" class="hover:text-white">Instagram</a>
                                </div>
                            </div>

                        </div>


                        <div class="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-400">
                            © 2026 MyWebsite. All rights reserved.
                        </div>

                    </div>
                </footer>
            </div>
        </>
    )
}

export default Footer
