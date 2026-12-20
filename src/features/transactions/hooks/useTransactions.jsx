import { useEffect, useState } from "react";
import { transactions as sampleTransactions } from "@/data/mockData";

const STORAGE_KEY = "spendwise.transactions";

function loadTransactions(){
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if(saved){
            return JSON.parse(saved);
        }
        return sampleTransactions
    } catch {
        return sampleTransactions;
    }
}

export function useTransactions(){
    const[transactions, setTransactions] = useState(loadTransactions);
    
    useEffect(() =>{
        localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
    }, [transactions]);

    function addTransaction(data){
        setTransactions((current) => [{
            id: crypto.randomUUID(), ...data}, ...current]);
    }

    function deleteTransaction(id){
        setTransactions((current) => current.filter((t) => t.id !== id));
    }

    return { transactions, addTransaction, deleteTransaction };
}
