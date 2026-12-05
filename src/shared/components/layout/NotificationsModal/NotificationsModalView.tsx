import { Ionicons } from '@expo/vector-icons'
import { FlatList, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import Alert from '@shared/components/feedback/Alert'
import { colors, spacing } from '@shared/styles/style'
import {
  formatNotificationDate,
  getNotificationPreview,
  getNotificationPropertyCount,
} from './NotificationsModalModel'
import { useNotificationsModalViewModel } from './useNotificationsModalViewModel'
import { useTranslation } from 'react-i18next'

type NotificationsModalViewProps = {
  visible: boolean
  onClose: () => void
  onUnreadCountChange: (count: number) => void
}

export default function NotificationsModalView(props: NotificationsModalViewProps) {
  const viewModel = useNotificationsModalViewModel(props)
  const { t } = useTranslation()
  const selectedNotification = viewModel.selectedNotification

  return (
    <>
      <Modal animationType="slide" onRequestClose={viewModel.handleClose} transparent={false} visible={props.visible}>
        <SafeAreaProvider>
          <SafeAreaView edges={['top', 'bottom']} style={styles.container}>
            <View style={styles.header}>
              <Pressable accessibilityLabel={t('notifications.close')} accessibilityRole="button" onPress={viewModel.handleClose} style={styles.iconButton}>
                <Ionicons name="arrow-back" size={24} color={colors.secondary} />
              </Pressable>
              <Text style={styles.title}>{t('notifications.title')}</Text>
              <View style={styles.headerSpacer} />
              {viewModel.hasUnread && viewModel.notifications.length > 0 ? (
                <Pressable accessibilityLabel="Marcar todas como lidas" accessibilityRole="button" onPress={() => void viewModel.handleMarkAllAsRead()} style={styles.markAllButton}>
                  <Text style={styles.markAllButtonText}>Marcar todas como lidas</Text>
                </Pressable>
              ) : (
                <View style={styles.headerSpacer} />
              )}
            </View>

            {viewModel.error ? <Text style={styles.errorText}>{t(viewModel.error, { defaultValue: viewModel.error })}</Text> : null}
            {viewModel.isLoading ? <Text style={styles.statusText}>{t('notifications.loading')}</Text> : null}

            <FlatList
              contentContainerStyle={styles.list}
              data={viewModel.notifications}
              keyExtractor={(notification) => String(notification.userNotificationId)}
              refreshing={viewModel.isLoading}
              onRefresh={viewModel.handleRefreshUnreadCount}
              onEndReached={viewModel.handleLoadMore}
              onEndReachedThreshold={0.5}
              ListEmptyComponent={!viewModel.isLoading && viewModel.notifications.length === 0
                ? <Text style={styles.statusText}>{t('notifications.empty')}</Text>
                : undefined}
              ListFooterComponent={viewModel.isLoadingMore ? (
                <View style={styles.loadMoreContainer}>
                  <Text style={styles.loadMoreText}>Carregando mais...</Text>
                </View>
              ) : viewModel.hasNextPage === false && viewModel.notifications.length > 0 ? (
                <View style={styles.loadMoreContainer}>
                  <Text style={styles.loadMoreText}>Todas as notificações carregadas</Text>
                </View>
              ) : undefined}
              renderItem={({ item: notification }) => (
                <View style={[styles.notificationItem, !notification.readAt && styles.unreadItem]}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ busy: viewModel.isUpdating }}
                    onPress={() => void viewModel.handleSelectNotification(notification)}
                    style={styles.notificationContent}
                  >
                    <View style={styles.itemHeader}>
                      <Text style={styles.itemTitle}>{notification.title}</Text>
                      {!notification.readAt ? <View style={styles.unreadDot} /> : null}
                    </View>
                    <Text numberOfLines={2} style={styles.itemPreview}>{getNotificationPreview(notification)}</Text>
                    <View style={styles.itemFooter}>
                      {notification.type === 'NEW_PROPERTY' && getNotificationPropertyCount(notification) > 0 ? (
                        <View accessibilityLabel={`${getNotificationPropertyCount(notification)} imóveis`} style={styles.propertyCountBadge}>
                          <Text style={styles.propertyCountText}>{getNotificationPropertyCount(notification)}</Text>
                        </View>
                      ) : null}
                      <Text style={styles.itemDate}>{formatNotificationDate(notification.createdAt)}</Text>
                    </View>
                  </Pressable>
                  <Pressable
                    accessibilityLabel={t('notifications.delete')}
                    accessibilityRole="button"
                    disabled={viewModel.isUpdating}
                    onPress={() => void viewModel.handleDeleteNotification(notification)}
                    style={styles.dismissButton}
                  >
                    <Ionicons name="close" size={20} color={colors.secondary} />
                  </Pressable>
                </View>
              )}
            />
          </SafeAreaView>
        </SafeAreaProvider>
      </Modal>

      <Modal animationType="slide" onRequestClose={() => viewModel.setSelectedNotification(null)} transparent={false} visible={selectedNotification !== null}>
        <SafeAreaProvider>
          <SafeAreaView edges={['top', 'bottom']} style={styles.container}>
            <View style={styles.header}>
              <Pressable accessibilityLabel={t('notifications.back')} accessibilityRole="button" onPress={() => viewModel.setSelectedNotification(null)} style={styles.iconButton}>
                <Ionicons name="arrow-back" size={24} color={colors.secondary} />
              </Pressable>
              <Text style={styles.title}>{t('notifications.detailTitle')}</Text>
              <Pressable accessibilityLabel={t('notifications.close')} accessibilityRole="button" onPress={viewModel.handleClose} style={styles.iconButton}>
                <Ionicons name="close" size={24} color={colors.secondary} />
              </Pressable>
            </View>

            {selectedNotification ? (
              <ScrollView contentContainerStyle={styles.detailContent}>
                {viewModel.error ? <Alert message={t(viewModel.error, { defaultValue: viewModel.error })} /> : null}
                <Text style={styles.detailTitle}>{selectedNotification.title}</Text>
                <Text style={styles.itemDate}>{formatNotificationDate(selectedNotification.createdAt)}</Text>
                <Text style={styles.detailMessage}>{selectedNotification.message}</Text>

                {getNotificationPropertyCount(selectedNotification) > 0 && (
                  <Pressable
                    accessibilityLabel={
                      getNotificationPropertyCount(selectedNotification) === 1
                        ? 'Ver imóvel'
                        : `Ver ${getNotificationPropertyCount(selectedNotification)} imóveis`
                    }
                    accessibilityRole="button"
                    onPress={() => viewModel.openNotificationProperties(selectedNotification)}
                    style={styles.viewPropertyButton}
                  >
                    <Ionicons name="home-outline" size={18} color={colors.white} />
                    <Text style={styles.viewPropertyButtonText}>
                      {getNotificationPropertyCount(selectedNotification) === 1
                        ? 'Ver imóvel'
                        : `Ver ${getNotificationPropertyCount(selectedNotification)} imóveis`}
                    </Text>
                  </Pressable>
                )}

                <Pressable accessibilityRole="button" disabled={viewModel.isUpdating} onPress={() => void viewModel.handleDeleteNotification()} style={styles.deleteButton}>
                  <Ionicons name="trash-outline" size={18} color={colors.white} />
                  <Text style={styles.deleteButtonText}>{t('notifications.delete')}</Text>
                </Pressable>
              </ScrollView>
            ) : null}
          </SafeAreaView>
        </SafeAreaProvider>
      </Modal>
    </>
  )
}

const styles = StyleSheet.create({
  container: { backgroundColor: colors.white, flex: 1 },
  header: { alignItems: 'center', borderBottomColor: colors.primaryLight, borderBottomWidth: 1, flexDirection: 'row', justifyContent: 'space-between', padding: spacing.md },
  headerSpacer: { minWidth: 38 },
  iconButton: { alignItems: 'center', justifyContent: 'center', minWidth: 38, minHeight: 38 },
  title: { color: colors.text, fontSize: 18, fontWeight: '700' },
  markAllButton: { paddingHorizontal: spacing.sm, paddingVertical: spacing.xs },
  markAllButtonText: { color: colors.primary, fontSize: 13, fontWeight: '600' },
  list: { gap: spacing.sm, padding: spacing.md, paddingBottom: spacing.xl },
  notificationItem: { borderColor: colors.surface, borderRadius: 10, borderWidth: 1, flexDirection: 'row', padding: spacing.md },
  notificationContent: { flex: 1 },
  unreadItem: { borderColor: colors.primaryLight, backgroundColor: '#fff8fc' },
  itemHeader: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  itemTitle: { color: colors.text, flex: 1, fontSize: 16, fontWeight: '700' },
  itemPreview: { color: colors.mutedText, fontSize: 14, lineHeight: 20, marginTop: spacing.sm },
  itemDate: { color: colors.mutedText, fontSize: 12, marginTop: spacing.sm },
  itemFooter: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  propertyCountBadge: { alignItems: 'center', backgroundColor: colors.primaryLight, borderRadius: 999, minWidth: 24, paddingHorizontal: spacing.sm, paddingVertical: 2 },
  propertyCountText: { color: colors.primary, fontSize: 12, fontWeight: '700' },
  unreadDot: { backgroundColor: colors.primary, borderRadius: 999, height: 8, marginLeft: spacing.sm, width: 8 },
  dismissButton: { alignItems: 'center', justifyContent: 'flex-start', marginLeft: spacing.sm, minHeight: 28, minWidth: 28 },
  statusText: { color: colors.mutedText, padding: spacing.lg, textAlign: 'center' },
  errorText: { color: colors.error, paddingHorizontal: spacing.md, paddingTop: spacing.md },
  detailContent: { padding: spacing.lg },
  detailTitle: { color: colors.text, fontSize: 24, fontWeight: '700' },
  detailMessage: { color: colors.text, fontSize: 16, lineHeight: 24, marginTop: spacing.lg },
  viewPropertyButton: { alignItems: 'center', backgroundColor: colors.primary, borderRadius: 8, flexDirection: 'row', gap: spacing.sm, justifyContent: 'center', marginTop: spacing.lg, marginBottom: spacing.md, padding: spacing.md },
  viewPropertyButtonText: { color: colors.white, fontSize: 15, fontWeight: '700' },
  deleteButton: { alignItems: 'center', backgroundColor: colors.primary, borderRadius: 8, flexDirection: 'row', gap: spacing.sm, justifyContent: 'center', marginTop: spacing.xl, padding: spacing.md },
  deleteButtonText: { color: colors.white, fontSize: 14, fontWeight: '700' },
  loadMoreContainer: { alignItems: 'center', paddingVertical: spacing.lg },
  loadMoreText: { color: colors.mutedText, fontSize: 13 },
})