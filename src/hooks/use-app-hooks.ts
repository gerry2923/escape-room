// src/hooks/index.ts (или где у вас лежит этот файл)
import { ActionCreatorsMapObject, bindActionCreators } from '@reduxjs/toolkit';
import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';

import type { AppDispatch, RootState } from '../store';

type BoundActions<Actions extends ActionCreatorsMapObject> = {
  [key in keyof Actions]: Actions[key] extends { typePrefix: string }
    ? BoundAsyncThunk<Actions[key]>
    : Actions[key];
};

type BoundAsyncThunk<Thunk extends (...args: never[]) => Promise<unknown>> = (
  ...args: Parameters<Thunk>
) => Awaited<ReturnType<Thunk>>;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export const useActionCreators = <Actions extends ActionCreatorsMapObject>(
  actions: Actions,
): BoundActions<Actions> => {
  const dispatch = useAppDispatch();

  return useMemo(() => {
    const boundActions: Record<string, any> = {};

    // Проходимся по всем переданным экшенам
    for (const key in actions) {
      const action = actions[key];

      // Проверяем, является ли экшен асинхронным Thunk-ом (у него есть свойство typePrefix)
      if (typeof action === 'function' && 'typePrefix' in action) {
        // Если это Thunk, мы просто оборачиваем его в dispatch.
        // Это гарантирует, что ссылка на функцию не будет меняться.
        boundActions[key] = (...args: any[]) => dispatch(action(...args));
      } else {
        // Для обычных синхронных экшенов используем стандартный bindActionCreators
        boundActions[key] = bindActionCreators(action, dispatch);
      }
    }

    return boundActions as BoundActions<Actions>;
  }, [actions, dispatch]);
};
