import React from 'react';
import { Sparkles, Zap } from 'lucide-react';

interface NFTMinterProps {
  onMint: () => void;
  isMinting: boolean;
  mintedNFT: any;
  hasMinted: boolean;
}

export const NFTMinter: React.FC<NFTMinterProps> = ({
  onMint,
  isMinting,
  mintedNFT,
  hasMinted,
}) => {
  if (hasMinted && mintedNFT) {
    return (
      <div className="bg-gradient-to-br from-green-900/50 to-emerald-900/50 backdrop-blur-sm rounded-2xl p-8 border border-emerald-500/30">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-400 rounded-full mb-4">
            <Sparkles className="w-8 h-8 text-white animate-pulse" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">NFT Minted Successfully!</h2>
          <p className="text-emerald-200">Your gaming pass has been created</p>
        </div>

        <div className="bg-black/30 rounded-xl p-6 mb-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <img
              src={mintedNFT.image}
              alt={mintedNFT.name}
              className="w-32 h-32 rounded-lg object-cover border-2 border-emerald-400/50"
            />
            
            <div className="flex-1 text-center sm:text-left">
              <h3 className="text-xl font-bold text-white mb-2">{mintedNFT.name}</h3>
              <p className="text-gray-300 mb-4">{mintedNFT.description}</p>
              
              <div className="grid grid-cols-2 gap-2 text-sm">
                {mintedNFT.attributes.map((attr: any, index: number) => (
                  <div key={index} className="bg-purple-800/30 rounded-lg p-2">
                    <div className="text-purple-300 font-medium">{attr.trait_type}</div>
                    <div className="text-white">{attr.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-emerald-400 font-semibold">
            <Zap className="w-5 h-5" />
            Game Unlocked! Scroll down to play
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/30">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mb-4">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Mint Your Gaming NFT</h2>
        <p className="text-gray-300">Get exclusive access to Monad Flappy Bird</p>
      </div>

      <div className="bg-black/30 rounded-xl p-6 mb-6">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="w-32 h-32 bg-gradient-to-br from-purple-500 to-cyan-400 rounded-lg flex items-center justify-center">
            <Sparkles className="w-12 h-12 text-white" />
          </div>
          
          <div className="flex-1 text-center sm:text-left">
            <h3 className="text-xl font-bold text-white mb-2">Monad Flappy Bird Pass</h3>
            <p className="text-gray-300 mb-4">
              Exclusive NFT that unlocks the ultimate gaming experience on Monad testnet
            </p>
            
            <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
              <span className="px-3 py-1 bg-purple-800/50 text-purple-300 rounded-full text-sm">Game Access</span>
              <span className="px-3 py-1 bg-blue-800/50 text-blue-300 rounded-full text-sm">Monad Testnet</span>
              <span className="px-3 py-1 bg-pink-800/50 text-pink-300 rounded-full text-sm">Limited Edition</span>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={onMint}
          disabled={isMinting}
          className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold rounded-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {isMinting ? (
            <div className="flex items-center gap-3">
              <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
              <span>Minting NFT...</span>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5" />
              <span>Mint NFT (Free)</span>
            </div>
          )}
        </button>
        
        <p className="text-sm text-gray-400 mt-3">
          Free minting on Monad Testnet
        </p>
      </div>
    </div>
  );
};