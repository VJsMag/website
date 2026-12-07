---
layout: post
title: "When Collateral Was Not Enough: The Architecture of DeFi Risk"
description: "MakerDAO's March 2020 stress event showed that collateral, timely prices, available liquidity and transaction execution must work together."
date: 2020-03-12 12:00:00 +0000
archive_date_label: "MakerDAO Black Thursday stress event begins"
retrospective_written: "2026-12-08"
author: guillaumelauzier
image: "/images/editorial/when-collateral-was-not-enough.svg"
image_alt: "Collateral valuation flows through an oracle to liquidation execution; network and bidding risks can interrupt the chain."
image_caption: "Original conceptual diagram for this retrospective; not a historical photograph."
tags: ["history","decentralized finance","credit risk","liquidity","cryptography"]
---

On 12 March 2020, a sharp market decline put MakerDAO's collateralized lending mechanism under stress. Its subsequent governance poll on vault compensation described how high Ethereum transaction fees disrupted price updates and made bidding in liquidation auctions difficult. Scarce DAI liquidity compounded the problem. Some auctions concluded at or near zero bids, and both the protocol and vault holders incurred losses. [Maker governance compensation poll, 6 April 2020](https://vote.makerdao.com/polling/QmWC4qey).

The event is an important distinction for decentralized finance: holding collateral is not the same as being able to convert it into money when a borrower is under stress.

## The risk is a chain of dependencies

In an illustrative lending position, collateral worth 150 units supports debt of 100. Its collateral ratio is 150%. A 30% fall in collateral value reduces the ratio to 105% if debt is unchanged. If an invented liquidation rule requires 130%, the position has crossed the threshold. That calculation says nothing about whether the oracle has updated or whether liquidators can actually transact.

A risk assessment should therefore separate collateral risk, oracle risk, liquidity risk, execution risk, contract risk and governance risk. Interdependencies are crucial. Congestion can simultaneously delay oracle transactions, increase the cost of competing in auctions and reduce the number of market participants able to execute a strategy.

## Creditworthiness is not protocol safety

A wallet can have a long transaction history and no observed liquidation while holding positions in a vulnerable protocol. Conversely, a technically sound protocol can be used by a highly leveraged wallet. A useful scoring system should distinguish observed wallet behaviour from position exposure and protocol-level operational risks.

A synthetic stress test can illustrate this separation: shock collateral prices, apply an assumed delay to price updates, reduce available liquidity and constrain transaction throughput. Run each shock individually and in combination. Report the assumptions, coverage, failure modes and missing information rather than hiding them in one apparently precise number.

On-chain records also have limits. Wallet addresses are not equivalent to verified identities, and observable activity does not disclose all liabilities, assets or obligations. A score built only from observable activity should identify its scope and uncertainty.

These questions are directly related to [DeFiScoring](https://defiscoring.com), which concerns on-chain scoring and risk visibility. A historical stress event can be used as a challenge for a risk methodology, but not as proof that a current score anticipates every crisis.

*Editorial disclosure: DeFiScoring is a related project in the author's ecosystem. This historical analysis and its fictional arithmetic are educational, not a credit rating, protocol endorsement or investment recommendation.*
