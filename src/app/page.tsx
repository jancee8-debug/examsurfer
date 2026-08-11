import { AppShell } from '@/components/AppShell';
import entrySyllabus from '@/data/entry_syllabus.json';
import intermediateSyllabus from '@/data/intermediate_syllabus.json';
import entryQuestions from '@/data/entry_questions.json';
import intermediateQuestions from '@/data/intermediate_questions.json';
import { Syllabus, Question } from '@/types';

export default function Home() {
  return (
    <AppShell
      entrySyllabus={entrySyllabus as Syllabus}
      intermediarySyllabus={intermediateSyllabus as Syllabus}
      entryQuestions={entryQuestions as Question[]}
      intermediaryQuestions={intermediateQuestions as Question[]}
    />
  );
}
