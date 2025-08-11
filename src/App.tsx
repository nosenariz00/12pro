import React from 'react';
import { Header } from './components/Header';
import { WalletSelector } from './components/WalletSelector';
import { NFTMinter } from './components/NFTMinter';
import { FlappyBirdGame } from './components/FlappyBirdGame';
import { ParticleBackground } from './components/ParticleBackground';
import { useWallet } from './hooks/useWallet';
import { useNFT } from './hooks/useNFT';

function App() {
  const { wallet, isConnecting, connectWallet, disconnectWallet } = useWallet();
  const { isMinting, mintedNFT, hasMinted, mintNFT } = useNFT();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-x-hidden">
      <ParticleBackground />
      
      <div className="relative z-10">
        <Header
          walletAddress={wallet.address}
          isConnected={wallet.isConnected}
          onDisconnect={disconnectWallet}
        />

        <main className="container mx-auto px-4 py-8 space-y-8">
          {/* Hero Section */}
          <div className="text-center py-12">
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Monad Gaming
              </span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Mint exclusive NFTs and unlock the ultimate blockchain gaming experience on Monad testnet
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="px-4 py-2 bg-purple-800/30 rounded-full text-purple-300 border border-purple-500/30">
                🎮 Gaming NFTs
              </div>
              <div className="px-4 py-2 bg-blue-800/30 rounded-full text-blue-300 border border-blue-500/30">
                🔗 Monad Testnet
              </div>
              <div className="px-4 py-2 bg-cyan-800/30 rounded-full text-cyan-300 border border-cyan-500/30">
                ⚡ Free Minting
              </div>
            </div>
          </div>

          {/* Wallet Connection */}
          {!wallet.isConnected && (
            <div className="max-w-2xl mx-auto">
              <WalletSelector
                onConnect={connectWallet}
                isConnecting={isConnecting}
              />
            </div>
          )}

          {/* NFT Minting */}
          {wallet.isConnected && (
            <div className="max-w-2xl mx-auto">
              <NFTMinter
                onMint={mintNFT}
                isMinting={isMinting}
                mintedNFT={mintedNFT}
                hasMinted={hasMinted}
              />
            </div>
          )}

          {/* Game Section */}
          {hasMinted && (
            <div className="max-w-4xl mx-auto">
              <FlappyBirdGame />
            </div>
          )}

          {/* Footer */}
          <footer className="text-center py-8 text-gray-400">
            <p className="mb-2">Built on Monad Testnet</p>
            <p className="text-sm">
              Experience the future of blockchain gaming
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}

export default App;