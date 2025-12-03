![School of Solana](https://github.com/Ackee-Blockchain/school-of-solana/blob/master/.banner/banner.png?raw=true)

# School of Solana (Season 8) - Portfolio

This repository contains coursework, coding challenges, and final graduation project for the **Ackee Blockchain School of Solana (Season 8)**. The curriculum progressed from Rust fundamentals to complex Anchor program development and security auditing.

## 🚀 Final Graduation Project

**Discography Application**  
*Juke box - is a simple-decentralized audio player on Solana where artists can store their favorite discography in a decentralized fashion. Each record (account) is pinned to crypto wallet address using PDA. On the main page there is a music player, which fetches all the discography accounts from on-chain network. All available accounts or music tracks are available for playback.*

* **Program:** Rust & Anchor Framework
* **Frontend:** TypeScript & React
* **Solana Program ID:** `FqrWRRd9Zm5NosY73CjHowFCC44KbxXbUmQPpGrK4PMV`
* **Key Features:**
  - Initialize personal discography account to store favorite audio tracks
  - Seamlessly transfer SOL to any Solana wallet (airdrop)
  - Automatically create and play audio tracks
  - Real-time account updates after each transaction
  - PDA-based discography metadata with deterministic addressing
  - Cross-Program Invocations (CPI) to System Program for SOL transfers
* **Live Demo:** [https://jukebox-dapp.vercel.app/](https://jukebox-dapp.vercel.app/)

## 📂 Course Curriculum & Tasks

| Directory | Topic | Description |
| :--- | :--- | :--- |
| **task1-Trinitron** | **Solana Theory** | Exploration of the Solana ecosystem, CLI tools, and theoretical core concepts including account model, PDAs, and transaction structure. |
| **task2-Trinitron** | **Rust Fundamentals** | Implementation of geometric shapes with validation and trait implementations, plus a Calculator with arithmetic operations, history tracking, and overflow/underflow handling. |
| **task3-Trinitron** | **On-Chain Vault** | A secure Vault program demonstrating **PDAs**, **CPIs**, state management, and deposit/withdraw logic with lock/unlock functionality. |
| **task4-Trinitron** | **Decentralized Twitter** | A complex social dApp allowing users to tweet, like/dislike, and comment. Features unique PDA seeds for data relationships and content hash-based addressing. |
| **task5-Trinitron** | **Security Audit** | Analysis of Solana security mechanisms, runtime policies, and common vulnerabilities in SPL programs and Anchor applications. |
| **program-Trinitron** | **Final Project** | Decentralized audio player on Solana  - the graduation project showcasing learned concepts in production. |

## 🛠 Tech Stack

* **Languages:** Rust, TypeScript
* **Frameworks:** Anchor (v0.31.1), React
* **Tools:** Solana CLI (v2.2.12), Mocha/Chai (Testing), Vercel
* **Blockchain:** Solana (Devnet)

## 📊 Key Concepts Demonstrated

- **Program Derived Addresses (PDAs)** - Deterministic account generation
- **Cross-Program Invocations (CPIs)** - Calling other programs on-chain
- **Account Validation** - Secure account ownership and signer verification
- **State Management** - On-chain data storage and updates
- **Error Handling** - Custom error types and proper error propagation
- **Event Emission** - Logging important state changes
- **Rent Exemption** - Account lifecycle and lamport management
- **Security Best Practices** - Anchor constraints and runtime validations

## 🎓 Learning Outcomes

- Deep understanding of Solana's account model and programming paradigm
- Proficiency in Rust programming for blockchain development
- Hands-on experience with Anchor framework for rapid dApp development
- Knowledge of common security vulnerabilities and mitigation strategies
- Full-stack blockchain development from smart contracts to user interfaces

---

## 📝 License

Educational project completed as part of the Ackee Blockchain School of Solana (Season 8).

## 🔗 Useful Links

- [Ackee Blockchain](https://ackee.xyz/)
- [School of Solana](https://github.com/Ackee-Blockchain/school-of-solana)
- [Solana Documentation](https://docs.solana.com/)
- [Anchor Documentation](https://www.anchor-lang.com/)
