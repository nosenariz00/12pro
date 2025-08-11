import { useState, useCallback } from 'react';
import { NFTMetadata } from '../types';

export const useNFT = () => {
  const [isMinting, setIsMinting] = useState(false);
  const [mintedNFT, setMintedNFT] = useState<NFTMetadata | null>(null);
  const [hasMinted, setHasMinted] = useState(false);

  const mintNFT = useCallback(async () => {
    setIsMinting(true);
    
    try {
      // Simulate minting process
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const nftMetadata: NFTMetadata = {
        name: 'Monad Flappy Bird Pass',
        description: 'Exclusive NFT that unlocks the Monad Flappy Bird game experience',
        image: 'https://images.pexels.com/photos/14751274/pexels-photo-14751274.jpeg?auto=compress&cs=tinysrgb&w=400',
        attributes: [
          { trait_type: 'Game Access', value: 'Flappy Bird' },
          { trait_type: 'Network', value: 'Monad Testnet' },
          { trait_type: 'Rarity', value: 'Gaming Pass' },
          { trait_type: 'Mint Date', value: new Date().toISOString() },
        ],
      };
      
      setMintedNFT(nftMetadata);
      setHasMinted(true);
    } catch (error) {
      console.error('Failed to mint NFT:', error);
    } finally {
      setIsMinting(false);
    }
  }, []);

  return {
    isMinting,
    mintedNFT,
    hasMinted,
    mintNFT,
  };
};