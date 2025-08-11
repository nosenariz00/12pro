import React from 'react';
import { Wallet } from 'lucide-react';

interface WalletOption {
  id: string;
  name: string;
  icon: string;
}

interface WalletSelectorProps {
  onConnect: (walletId: string) => void;
  isConnecting: boolean;
}

const walletOptions: WalletOption[] = [
  { id: 'metamask', name: 'MetaMask', icon: '🦊' },
  { id: 'walletconnect', name: 'WalletConnect', icon: '🔗' },
  { id: 'coinbase', name: 'Coinbase Wallet', icon: '🏦' },
  { id: 'phantom', name: 'Phantom', icon: '👻' },
];

export const WalletSelector: React.FC<WalletSelectorProps> = ({
  onConnect,
  isConnecting,
}) => {
  return (
    <div className="bg-gradient-to-br from-purple-900/50 to-indigo-900/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/30">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full mb-4">
          <Wallet className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Connect Wallet</h2>
        <p className="text-gray-300">Choose your preferred wallet to continue</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {walletOptions.map((wallet) => (
          <button
            key={wallet.id}
            onClick={() => onConnect(wallet.id)}
            disabled={isConnecting}
            className="group relative p-6 bg-gradient-to-r from-purple-800/30 to-blue-800/30 rounded-xl border border-purple-400/30 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-cyan-400/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div className="relative flex flex-col items-center space-y-3">
              <span className="text-4xl">{wallet.icon}</span>
              <span className="text-lg font-semibold text-white group-hover:text-cyan-300 transition-colors">
                {wallet.name}
              </span>
              
              {isConnecting && (
                <div className="animate-spin w-5 h-5 border-2 border-cyan-400 border-t-transparent rounded-full" />
              )}
            </div>
          </button>
        ))}
      </div>

      <div className="mt-6 text-center text-sm text-gray-400">
        Supported on Monad Testnet
      </div>
    </div>
  );
};