import { useConnection, useWallet } from "@solana/wallet-adapter-react"
import { useEffect, useState } from "react";


export const ShowBalance = () => {

    const [balance, setBalance] = useState<number | null>(null);

    const { connection } = useConnection();
    const wallet = useWallet();




    useEffect(() => {
        async function getMyUserbalance() {
            if (!wallet.publicKey) return
            const balance = await connection.getBalance(wallet.publicKey);
            setBalance(balance)
        }
        getMyUserbalance()
    }, [wallet])


    return <div>
        Balance: <span >{balance}</span> SOL
    </div>
}