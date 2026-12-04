import { site } from './site';

export type FaqItem = { question: string; answer: string };

/** Answers that are not yet a product decision are marked CONFIRM in the source comment beside the draft. */
export const faq: FaqItem[] = [
  {
    // CONFIRM
    question: 'What exactly do I get?',
    answer:
      'A component from the library, a short recording of it, and a rebuild prompt that lists the files an agent should write. You paste that prompt into your editor. The live catalogue on this site is the list behind Browse the library.',
  },
  {
    // CONFIRM
    question: 'Do I need to be a developer?',
    answer:
      'You need a project an agent can edit. The prompts are written for Claude Code, Cursor, Codex, and v0. You do not hand-write the shader or the component if the agent does.',
  },
  {
    // CONFIRM
    question: 'Which AI tools do the prompts work with?',
    answer: 'The story on the homepage names Claude Code, Cursor, Codex, and v0. Those are the tools the prompts are written for.',
  },
  {
    question: 'Can I use these for client work?',
    answer:
      'Yes, on your own sites and on sites you are paid to build. You may not resell or redistribute the source templates or the marketing assets as a library of your own.',
  },
  {
    // CONFIRM
    question: 'How often do new prompts drop?',
    answer: 'The library line on the homepage says new components land most weeks. There is no fixed calendar yet.',
  },
  {
    // CONFIRM
    question: 'Do you offer refunds?',
    answer: `The refund page is still a draft. Write to ${site.supportEmail} and we will say what applies to your plan before you are charged.`,
  },
  {
    // CONFIRM
    question: 'Is the 3D collection included in the Monthly plan?',
    answer: 'No. The pricing section includes the wider 3D collection with Yearly and Lifetime only.',
  },
  {
    // CONFIRM
    question: 'Is there a limit on how much I can download?',
    answer:
      'Monthly is written as a fair-use cap of 10 premium templates a week. Yearly and Lifetime are written with no cap. That cap is not enforced in this codebase yet.',
  },
  {
    // CONFIRM
    question: 'Do Monthly and Yearly renew automatically?',
    answer: 'Monthly and Yearly renew until you cancel. Lifetime is a single payment and does not renew.',
  },
];
