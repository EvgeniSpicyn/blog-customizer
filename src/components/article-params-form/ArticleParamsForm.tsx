import {
  backgroundColors,
  contentWidthArr,
  defaultArticleState,
  fontColors,
  fontSizeOptions,
  fontFamilyOptions,
} from '@/constants/articleProps';
import { useOutsideClickClose } from '@/hooks/useOutsideClickClose';
import { ArrowButton } from '@/ui/arrow-button';
import { RadioGroup } from '@/ui/radio-group';
import { Select } from '@/ui/select';
import { Separator } from '@/ui/separator';
import { clsx } from 'clsx';
import { useRef, useState } from 'react';
import { Button } from 'src/ui/button';
import { Text } from 'src/ui/text';

import type { ArticleStateType, OptionType } from '@/constants/articleProps.ts';

import styles from './ArticleParamsForm.module.scss';

type ArticleParamsFormProps = {
  settings: ArticleStateType;
  setArticleState: (newSettings: ArticleStateType) => void;
};

export const ArticleParamsForm = ({
  settings,
  setArticleState,
}: ArticleParamsFormProps): React.JSX.Element => {
  const [formState, setFormState] = useState<ArticleStateType>(settings);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement | null>(null);

  // Клик вне - слушатель вешается только при открытом сайдбаре
  useOutsideClickClose({
    isOpen: isSidebarOpen,
    rootRef: sidebarRef,
    onChange: setIsSidebarOpen,
  });

  const handleDraftUpdate =
    (field: keyof ArticleStateType) =>
    (value: OptionType): void => {
      /* setDraft({...draft, [field]: value }); */
      setFormState((prevState) => ({ ...prevState, [field]: value }));
    };

  const handleApply = (): void => {
    setArticleState(formState);
    setIsSidebarOpen(false);
  };

  const handleReset = (): void => {
    setFormState(defaultArticleState);
    setArticleState(defaultArticleState);
  };

  return (
    <>
      <ArrowButton
        isOpen={isSidebarOpen}
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      />
      <aside
        ref={sidebarRef}
        className={clsx(styles.container, {
          [styles.container_open]: isSidebarOpen,
        })}
      >
        <form
          className={styles.form}
          onSubmit={(event) => {
            event.preventDefault();
            handleApply();
          }}
          onReset={() => {
            handleReset();
          }}
        >
          <Text as="h2" size={31} weight={800} uppercase>
            задайте параметры
          </Text>

          <Select
            title="Шрифт"
            selected={formState.fontFamilyOption}
            options={fontFamilyOptions}
            onChange={handleDraftUpdate('fontFamilyOption')}
          />

          <RadioGroup
            name="Размер шрифта"
            title="Размер шрифта"
            options={fontSizeOptions}
            selected={formState.fontSizeOption}
            onChange={handleDraftUpdate('fontSizeOption')}
          />

          <Select
            title="Цвет шрифта"
            selected={formState.fontColor}
            options={fontColors}
            onChange={handleDraftUpdate('fontColor')}
          />

          <Separator />

          <Select
            title="Цвет фона"
            selected={formState.backgroundColor}
            options={backgroundColors}
            onChange={handleDraftUpdate('backgroundColor')}
          />

          <Select
            title="Ширина контента"
            selected={formState.contentWidth}
            options={contentWidthArr}
            onChange={handleDraftUpdate('contentWidth')}
          />

          <div className={styles.bottomContainer}>
            <Button title="Сбросить" type="clear" htmlType="reset" />
            <Button title="Применить" type="apply" htmlType="submit" />
          </div>
        </form>
      </aside>
    </>
  );
};
