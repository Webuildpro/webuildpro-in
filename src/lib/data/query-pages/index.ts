import type { BlogArticle } from '../blog';
import { queryPartA } from './part-a';
import { queryPartB } from './part-b';
import { queryPartC } from './part-c';
import { queryPartD } from './part-d';
import { queryPartE } from './part-e';

/** 20 posts written from Search Console queries of 8+ words (2026-12-02). */
export const queryArticles: BlogArticle[] = [...queryPartA, ...queryPartB, ...queryPartC, ...queryPartD, ...queryPartE];
