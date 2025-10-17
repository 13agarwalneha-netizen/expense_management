
export interface Balance {
  userId: string;
  userName: string;
  balancePaise: number;
}

export interface Transaction {
  fromId: string;
  fromName: string;
  toId: string;
  toName: string;
  amountPaise: number;
}

export const simplifyDebts = (balances: Balance[]): Transaction[] => {
  const debtors = balances.filter(b => b.balancePaise < 0).sort((a, b) => a.balancePaise - b.balancePaise);
  const creditors = balances.filter(b => b.balancePaise > 0).sort((a, b) => b.balancePaise - a.balancePaise);
  
  const transactions: Transaction[] = [];

  let debtorIndex = 0;
  let creditorIndex = 0;

  while (debtorIndex < debtors.length && creditorIndex < creditors.length) {
    const debtor = debtors[debtorIndex];
    const creditor = creditors[creditorIndex];

    const amountToSettle = Math.min(Math.abs(debtor.balancePaise), creditor.balancePaise);

    if (amountToSettle > 0) {
      transactions.push({
        fromId: debtor.userId,
        fromName: debtor.userName,
        toId: creditor.userId,
        toName: creditor.userName,
        amountPaise: amountToSettle,
      });

      debtor.balancePaise += amountToSettle;
      creditor.balancePaise -= amountToSettle;
    }

    if (Math.round(debtor.balancePaise) === 0) {
      debtorIndex++;
    }
    if (Math.round(creditor.balancePaise) === 0) {
      creditorIndex++;
    }
  }

  return transactions;
};
