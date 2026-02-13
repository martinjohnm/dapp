import { useConnection, useWallet } from "@solana/wallet-adapter-react"
import { LAMPORTS_PER_SOL } from "@solana/web3.js";


export const Airdrop = () => {
    
    const wallet = useWallet();
    const { connection } = useConnection();

    function requestAirDrop() {
        const pubKey = wallet.publicKey
        const amount =  document.getElementById("amount").value
        if (!pubKey) return
        connection.requestAirdrop(pubKey, Number(amount)*LAMPORTS_PER_SOL)
    }

    return <div>
        <input id="amount" type="text" placeholder="Amount" />
        <button onClick={requestAirDrop}>Send airdrop</button>
        {wallet.publicKey?.toBase58()}
    </div>
}