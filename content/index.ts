import refresher from './chapters/refresher';
import integrals from './chapters/integrals';
import matrices from './chapters/matrices';
import partial from './chapters/partial-derivatives';
import papers from './papers';

export const chapters = [refresher, integrals, matrices, partial];
export const chapterById = (id: string) => chapters.find((c) => c.id === id);
export { papers };
