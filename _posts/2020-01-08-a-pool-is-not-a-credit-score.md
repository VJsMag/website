---
layout: post
title: "A Pool Is Not a Credit Score: Measuring DeFi Lending Risk"
description: "The emergence of pooled lending separated wallet behaviour from protocol liquidity. These are different dimensions of risk and deserve separate measurements."
date: 2020-01-08 12:00:00 +0000
archive_date_label: "Aave V1 launches on Ethereum"
retrospective_written: "2026-12-08"
author: guillaumelauzier
image: "/images/editorial/a-pool-is-not-a-credit-score.svg"
image_alt: "WALLET: Observed activity; POSITION: Collateral and debt; PROTOCOL: Pool liquidity. Report the date, data coverage and assumptions for every score."
image_caption: "Original conceptual study for this retrospective, not archival imagery."
tags: ["history","decentralized finance","credit scoring","risk management"]
---

According to Aave's protocol changelog, its first version launched on Ethereum mainnet on 8 January 2020. It introduced liquidity pools through which participants could supply and borrow assets under smart-contract rules. [Aave protocol changelog](https://aave.com/docs/resources/changelog).

A pooled lending system raises a question that is easy to obscure in a single score. Is the subject being measured a wallet, one of its positions, or the mechanism supplying liquidity to that position?

## Three separate risk objects

A wallet-level analysis may consider observed repayments, transaction history and the use of borrowed capital. Its coverage is limited to observable addresses and chains. Several addresses may belong to one entity, and one address may represent a contract or shared account rather than a person.

A position-level analysis measures its collateral, debt and the applicable liquidation rules. An apparently comfortable ratio may change quickly when collateral prices or liabilities change. The calculation must identify which prices, timestamps and rules were used.

A protocol-level analysis considers factors such as available liquidity, dependencies on price feeds, contract upgrades, governance and network execution. These properties are shared across users but can have different consequences for different positions.

## A simplified liquidity example

Imagine a fictional pool with 1,000 units supplied and 800 units borrowed. Ignoring reserves, accrued interest and other accounting adjustments, the utilization is 80% and 200 units remain available. If a request for withdrawal exceeds those 200 units, the simplified pool cannot satisfy the entire request without additional liquidity or repayment.

This is not an Aave accounting formula, nor a prediction of any pool's behaviour. It illustrates why a strong wallet history cannot guarantee liquidity at the protocol level.

A useful assessment should report each component with an observation timestamp, the covered networks, an explanation of missing data and explicit limitations. Test synthetic cases where a healthy wallet holds concentrated exposure, where a protocol's liquidity changes suddenly, and where an address has very little history. Unknown evidence should remain unknown, not silently become a favourable or unfavourable judgment.

These distinctions are directly relevant to [DeFiScoring](https://defiscoring.com), which addresses on-chain credit scoring and risk visibility. They also matter to financial-model builders who need to distinguish a risk estimate from a contractual or technical guarantee.

*Editorial disclosure: DeFiScoring is a related project in the author's ecosystem. The example is fictional and is not a protocol rating or investment recommendation.*
