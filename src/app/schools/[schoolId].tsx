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
import { LayersIcon, UsersRoundIcon } from '@/components/ui/registry-icons';
import { MonogramTile } from '@/shared/components/monogram-tile';
import { StatChip } from '@/shared/components/stat-chip';
import { toast } from '@/shared/lib/toast';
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
import { useResponsiveColumns } from '@/shared/hooks/use-responsive-columns';

export default function SchoolDetailScreen() {
  // Turmas of a single school: search, create/edit/delete via bottom sheets.
  const params = useLocalSearchParams<{ schoolId: string }>();
  const schoolId = String(params.schoolId);
  const school = useSchoolsStore((state) => state.schools.find((item) => item.id === schoolId));

  const { classes, status, error, reload, createClass, updateClass, deleteClass } =
    useClasses(schoolId);
  const [query, setQuery] = useState('');
  const search = useDebounce(query);
  const columns = useResponsiveColumns();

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
    try {
      if (editing) {
        await updateClass(editing.id, values);
        toast.success('Turma atualizada');
      } else {
        await createClass(values);
        toast.success('Turma adicionada');
      }
    } catch {
      toast.error('Não foi possível salvar. Tente novamente.');
      throw new Error('submit-failed');
    }
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    try {
      await deleteClass(pendingDelete.id);
      toast.success('Turma excluída');
    } catch {
      toast.error('Não foi possível excluir. Tente novamente.');
    } finally {
      setPendingDelete(undefined);
    }
  };

  const isInitialLoading = status === 'loading' && classes.length === 0;
  const isError = status === 'error' && classes.length === 0;

  const countLabel = classes.length === 1 ? '1 turma' : `${classes.length} turmas`;

  return (
    <ScreenContainer>
      <ScreenHeader
        title={school?.name ?? 'Turmas'}
        subtitle={school?.address}
        leading={school ? <MonogramTile name={school.name} size="lg" /> : undefined}
        action={classes.length > 0 ? <StatChip icon={LayersIcon} label={countLabel} /> : undefined}
        showBack
      />

      {classes.length > 0 ? (
        <Box className="px-5 pb-3">
          <SearchBar value={query} onChangeText={setQuery} placeholder="Buscar turma" />
        </Box>
      ) : null}

      {isInitialLoading ? (
        <LoadingState label="Carregando turmas" />
      ) : isError ? (
        <ErrorState message={error ?? 'Não foi possível carregar as turmas'} onRetry={reload} />
      ) : (
        <FlatList
          key={columns}
          data={filtered}
          keyExtractor={(item) => item.id}
          numColumns={columns}
          columnWrapperStyle={columns > 1 ? { gap: 12 } : undefined}
          contentContainerStyle={{
            padding: 20,
            paddingTop: 4,
            paddingBottom: 96,
            gap: 12,
            flexGrow: 1,
          }}
          renderItem={({ item }) => (
            <Box className="flex-1">
              <ClassCard schoolClass={item} onOpenActions={() => setActionsFor(item)} />
            </Box>
          )}
          ListEmptyComponent={
            <EmptyState
              icon={UsersRoundIcon}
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
          <ActionsheetItem
            onPress={() => actionsFor && openEdit(actionsFor)}
            className="data-[focus=true]:bg-transparent"
          >
            <ActionsheetIcon as={EditIcon} className="text-foreground" />
            <ActionsheetItemText>Editar</ActionsheetItemText>
          </ActionsheetItem>
          <ActionsheetItem
            onPress={() => {
              const target = actionsFor;
              setActionsFor(undefined);
              setPendingDelete(target);
            }}
            className="data-[focus=true]:bg-transparent data-[hover=true]:bg-destructive/10 data-[active=true]:bg-destructive/10 web:data-[focus-visible=true]:bg-destructive/10"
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
