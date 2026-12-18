import { defaultArticleState } from '@/constants/articleProps.ts';
import { useState } from 'react';

import { Article } from '@components/article';
import { ArticleParamsForm } from '@components/article-params-form';

import type { ArticleStateType } from '@/constants/articleProps.ts';

import styles from './app.module.scss';

export const App = (): React.JSX.Element => {
  const [articleState, setArticleState] =
    useState<ArticleStateType>(defaultArticleState);
  return (
    <main
      className={styles.main}
      style={
        {
          '--font-family': articleState.fontFamilyOption.value,
          '--font-color': articleState.fontColor.value,
          '--bg-color': articleState.backgroundColor.value,
          '--container-width': articleState.contentWidth.value,
          '--font-size': articleState.fontSizeOption.value,
        } as React.CSSProperties
      }
    >
      <ArticleParamsForm settings={articleState} setArticleState={setArticleState} />
      <Article />
    </main>
  );
};
