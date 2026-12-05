# Plan

- Status: approved

## Current flow

The backend stores a singular `notificacao.advertisement_id`. The job iterates property by property, creating a notification and push request for each compatible user/property pair. Deduplication also reads only that singular ID. App DTOs and Expo push parsing carry one property ID; the existing notifications modal and `Properties` feed can be reused.

## Implementation

1. Add a `notificacao_anuncio` association table via migration and map it as an `@ElementCollection`; retain `advertisement_id` and legacy fallback.
2. Expand the domain, mapper, and inbox contract with `advertisementIds` and count; aggregate eligible properties by user in one job execution and request one push per group.
3. Include type, notification ID, count, and property IDs in Expo payload while preserving current preference and delivery status behavior.
4. Update app DTOs/services, show the group indicator in the modal, and open the existing property feed filtered by IDs; preserve legacy notifications and other types.
5. Test grouping, compatibility, deduplication, preferences, and payload; run backend suite and `npm run typecheck`.

## Validation and risks

The association table grows with property references, and a large list may increase push payload size. The existing feed fetches active properties; IDs no longer active are not rendered. No new endpoint or screen is needed because the push contains IDs and the inbox returns persisted associations. Confirm the cron remains unchanged.
