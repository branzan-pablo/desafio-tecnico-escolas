import { useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList } from 'react-native';

import {
  Actionsheet,
  ActionsheetBackdrop,
  ActionsheetContent,
  ActionsheetDragIndicator,
  ActionsheetDragIndicatorWrapper,
  ActionsheetIcon,
  ActionsheetItem,
  ActionsheetItemText,
} from '@/components/ui/actionsheet';
import { Box } from '@/components/ui/box';
import { Fab, FabIcon, FabLabel } from '@/components/ui/fab';
import { AddIcon, EditIcon, TrashIcon } from '@/components/ui/icon';
import { ClassCard } from '@/features/classes/class-card';
import { ClassFormSheet } from '@/features/classes/class-form-sheet';
import type { SchoolClass, SchoolClassInput } from '@/features/classes/classes.types';
import { useClasses } from '@/features/classes/use-classes';
import { useSchoolsStore } from '@/features/schools/schools.store';
import { ConfirmDialog } from '@/shared/components/confirm-dialog';
import { EmptyState } from '@/shared/components/empty-state';
import { ErrorState } from '@/shared/components/error-state';
import { LoadingState } from '@/shared/components/loading-state';
import { ScreenContainer } from '@/shared/components/screen-container';
import { ScreenHeader } from '@/shared/components/screen-header';
import { SearchBar } from '@/shared/components/search-bar';
import { useDebounce } from '@/shared/hooks/use-debounce';

export default function SchoolDetailScreen() {
  const params = useLocalSearchParams<{ schoolId: string }>();
  const schoolId = String(params.schoolId);
  const school = useSchoolsStore((state) => state.schools.find((item) => item.id === schoolId));

  const { classes, status, error, reload, createClass, updateClass, deleteClass } =
    useClasses(schoolId);
  const [query, setQuery] = useState('');
  const search = useDebounce(query);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<SchoolClass | undefined>();
  const [actionsFor, setActionsFor] = useState<SchoolClass | undefined>();
  const [pendingDelete, setPendingDelete] = useState<SchoolClass | undefined>();

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return classes;
    return classes.filter((item) => item.name.toLowerCase().includes(term));
  }, [classes, search]);

  const openCreate = () => {
    setEditing(undefined);
    setFormOpen(true);
  };

  const openEdit = (schoolClass: SchoolClass) => {
    setActionsFor(undefined);
    setEditing(schoolClass);
    setFormOpen(true);
  };

  const submitForm = async (values: SchoolClassInput) => {
    if (editing) {
      await updateClass(editing.id, values);
    } else {
      await createClass(values);
    }
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    await deleteClass(pendingDelete.id);
    setPendingDelete(undefined);
  };

  const isInitialLoading = status === 'loading' && classes.length === 0;
  const isError = status === 'error' && classes.length === 0;

  return (
    <ScreenContainer>
      <ScreenHeader title={school?.name ?? 'Turmas'} subtitle={school?.address} showBack />

      <Box className="px-5 pb-3">
        <SearchBar value={query} onChangeText={setQuery} placeholder="Buscar turma" />
      </Box>

      {isInitialLoading ? (
        <LoadingState label="Carregando turmas" />
      ) : isError ? (
        <ErrorState message={error ?? 'Não foi possível carregar as turmas'} onRetry={reload} />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{
            padding: 20,
            paddingTop: 4,
            paddingBottom: 96,
            gap: 12,
            flexGrow: 1,
          }}
          renderItem={({ item }) => (
            <ClassCard schoolClass={item} onOpenActions={() => setActionsFor(item)} />
          )}
          ListEmptyComponent={
            <EmptyState
              title={search ? 'Nenhuma turma encontrada' : 'Nenhuma turma cadastrada'}
              description={
                search
                  ? 'Tente buscar por outro nome.'
                  : 'Toque em Nova turma para cadastrar a primeira.'
              }
            />
          }
        />
      )}

      <Fab onPress={openCreate} placement="bottom right" size="lg">
        <FabIcon as={AddIcon} />
        <FabLabel>Nova turma</FabLabel>
      </Fab>

      <ClassFormSheet
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={submitForm}
        schoolClass={editing}
      />

      <Actionsheet isOpen={Boolean(actionsFor)} onClose={() => setActionsFor(undefined)}>
        <ActionsheetBackdrop />
        <ActionsheetContent>
          <ActionsheetDragIndicatorWrapper>
            <ActionsheetDragIndicator />
          </ActionsheetDragIndicatorWrapper>
          <ActionsheetItem onPress={() => actionsFor && openEdit(actionsFor)}>
            <ActionsheetIcon as={EditIcon} className="text-foreground" />
            <ActionsheetItemText>Editar</ActionsheetItemText>
          </ActionsheetItem>
          <ActionsheetItem
            onPress={() => {
              const target = actionsFor;
              setActionsFor(undefined);
              setPendingDelete(target);
            }}
          >
            <ActionsheetIcon as={TrashIcon} className="text-destructive" />
            <ActionsheetItemText className="text-destructive">Excluir</ActionsheetItemText>
          </ActionsheetItem>
        </ActionsheetContent>
      </Actionsheet>

      <ConfirmDialog
        isOpen={Boolean(pendingDelete)}
        title="Excluir turma"
        description={
          pendingDelete
            ? `Remover a turma "${pendingDelete.name}"? Esta ação não pode ser desfeita.`
            : undefined
        }
        confirmLabel="Excluir"
        destructive
        onConfirm={confirmDelete}
        onClose={() => setPendingDelete(undefined)}
      />
    </ScreenContainer>
  );
}
