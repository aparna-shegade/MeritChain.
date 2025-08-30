// MeritChain Configuration
// Update these values after deploying your contract

const CONFIG = {
    // Contract Configuration
    CONTRACT_ADDRESS: "0x0000000000000000000000000000000000000000", // UPDATE THIS
    
    // Contract ABI (copy from Remix after compilation)
    CONTRACT_ABI: [
        // This will be populated from Remix artifacts
        // Go to Remix → Compile → StudentResults.sol → Copy ABI
    ],
    
    // Monad Network Configuration
    MONAD_RPC_URL: "https://rpc.testnet.monad.xyz",
    CHAIN_ID: 10143, // Monad testnet chain ID
    CHAIN_NAME: "Monad Testnet",
    CURRENCY_SYMBOL: "MONAD",
    EXPLORER_URL: "https://explorer.testnet.monad.xyz",
    
    // Network details for MetaMask
    NETWORK_DETAILS: {
        chainId: '0x2797', // 10143 in hex
        chainName: 'Monad Testnet',
        nativeCurrency: {
            name: 'Monad',
            symbol: 'MONAD',
            decimals: 18
        },
        rpcUrls: ['https://rpc.testnet.monad.xyz'],
        blockExplorerUrls: ['https://explorer.testnet.monad.xyz'],
        iconUrls: ['https://monad.xyz/favicon.ico']
    },
    
    // Admin Wallet (from admin.csv)
    ADMIN_WALLET: "0x67576127ED8D7ce0abA84d2D04977F69ce7dbdC6"
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
} else {
    // Browser environment
    window.MERITCHAIN_CONFIG = window.MERITCHAIN_CONFIG || {};
    window.MERITCHAIN_CONFIG = CONFIG;
}
