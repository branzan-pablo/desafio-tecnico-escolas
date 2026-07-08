import { router } from 'expo-router';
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
import { HStack } from '@/components/ui/hstack';
import { AddIcon, EditIcon, Icon, TrashIcon } from '@/components/ui/icon';
import { Pressable } from '@/components/ui/pressable';
import { GraduationCapIcon, LogOutIcon } from '@/components/ui/registry-icons';
import { StatChip } from '@/shared/components/stat-chip';
import { toast } from '@/shared/lib/toast';
import { useAuthStore } from '@/features/auth/auth.store';
import { SchoolCard } from '@/features/schools/school-card';
import { SchoolFormSheet } from '@/features/schools/school-form-sheet';
import type { School, SchoolInput } from '@/features/schools/schools.types';
import { useSchools } from '@/features/schools/use-schools';
import { ConfirmDialog } from '@/shared/components/confirm-dialog';
import { EmptyState } from '@/shared/components/empty-state';
import { ErrorState } from '@/shared/components/error-state';
import { LoadingState } from '@/shared/components/loading-state';
import { ScreenContainer } from '@/shared/components/screen-container';
import { ScreenHeader } from '@/shared/components/screen-header';
import { SearchBar } from '@/shared/components/search-bar';
import { useDebounce } from '@/shared/hooks/use-debounce';
import { useResponsiveColumns } from '@/shared/hooks/use-responsive-columns';

export default function SchoolsScreen() {
  const { schools, status, error, reload, createSchool, updateSchool, deleteSchool } = useSchools();
  const signOut = useAuthStore((state) => state.signOut);
  const [query, setQuery] = useState('');
  const search = useDebounce(query);
  const columns = useResponsiveColumns();

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<School | undefined>();
  const [actionsFor, setActionsFor] = useState<School | undefined>();
  const [pendingDelete, setPendingDelete] = useState<School | undefined>();

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return schools;
    return schools.filter(
      (school) =>
        school.name.toLowerCase().includes(term) || school.address.toLowerCase().includes(term),
    );
  }, [schools, search]);

  const openCreate = () => {
    setEditing(undefined);
    setFormOpen(true);
  };

  const openEdit = (school: School) => {
    setActionsFor(undefined);
    setEditing(school);
    setFormOpen(true);
  };

  const submitForm = async (values: SchoolInput) => {
    try {
      if (editing) {
        await updateSchool(editing.id, values);
        toast.success('Escola atualizada');
      } else {
        await createSchool(values);
        toast.success('Escola adicionada');
      }
    } catch {
      toast.error('Não foi possível salvar. Tente novamente.');
      throw new Error('submit-failed');
    }
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    try {
      await deleteSchool(pendingDelete.id);
      toast.success('Escola excluída');
    } catch {
      toast.error('Não foi possível excluir. Tente novamente.');
    } finally {
      setPendingDelete(undefined);
    }
  };

  const isInitialLoading = status === 'loading' && schools.length === 0;
  const isError = status === 'error' && schools.length === 0;

  const countLabel = filtered.length === 1 ? '1 escola' : `${filtered.length} escolas`;

  const handleLogout = () => {
    void signOut();
    toast.success('Sessão encerrada');
  };

  return (
    <ScreenContainer>
      <ScreenHeader
        title="Escolas"
        subtitle="Cadastro da rede pública"
        action={
          <HStack className="items-center gap-1">
            {filtered.length > 0 ? (
              <StatChip icon={GraduationCapIcon} label={countLabel} />
            ) : null}
            <Pressable
              onPress={handleLogout}
              accessibilityRole="button"
              accessibilityLabel="Sair da conta"
              className="rounded-full p-2"
            >
              <Icon as={LogOutIcon} size="sm" className="text-muted-foreground" />
            </Pressable>
          </HStack>
        }
      />

      {schools.length > 0 ? (
        <Box className="px-5 pb-3">
          <SearchBar
            value={query}
            onChangeText={setQuery}
            placeholder="Buscar por nome ou endereço"
          />
        </Box>
      ) : null}

      {isInitialLoading ? (
        <LoadingState label="Carregando escolas" />
      ) : isError ? (
        <ErrorState message={error ?? 'Não foi possível carregar as escolas'} onRetry={reload} />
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
              <SchoolCard
                school={item}
                onPress={() =>
                  router.push({ pathname: '/schools/[schoolId]', params: { schoolId: item.id } })
                }
                onOpenActions={() => setActionsFor(item)}
              />
            </Box>
          )}
          ListEmptyComponent={
            <EmptyState
              icon={GraduationCapIcon}
              title={search ? 'Nenhuma escola encontrada' : 'Nenhuma escola cadastrada'}
              description={
                search
                  ? 'Tente buscar por outro nome ou endereço.'
                  : 'Toque em Nova escola para cadastrar a primeira.'
              }
            />
          }
        />
      )}

      <Fab onPress={openCreate} placement="bottom right" size="lg">
        <FabIcon as={AddIcon} />
        <FabLabel>Nova escola</FabLabel>
      </Fab>

      <SchoolFormSheet
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={submitForm}
        school={editing}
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
        title="Excluir escola"
        description={
          pendingDelete
            ? `Remover "${pendingDelete.name}" e todas as suas turmas? Esta ação não pode ser desfeita.`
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
