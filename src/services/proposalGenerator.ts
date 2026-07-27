export async function generateProposal(leadData) {
  const prompt = `
Generate a professional business proposal.

Company:
${leadData.company}

Requirements:
${leadData.requirements}

Budget:
${leadData.budget}

Create sections:
1. Introduction
2. Challenges
3. Proposed Solution
4. Timeline
5. Deliverables
6. Commercial Estimate
7. Conclusion
`;
}