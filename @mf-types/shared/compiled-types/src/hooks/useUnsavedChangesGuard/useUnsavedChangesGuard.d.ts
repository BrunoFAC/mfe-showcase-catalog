/**
 * While the form is dirty, navigation (useNavigation, version-check reload) asks for confirmation.
 * runWithoutGuard lets the form's own save-and-navigate pass without asking.
 */
export declare const useUnsavedChangesGuard: (isDirty: boolean) => {
    runWithoutGuard: (action: () => Promise<void>) => Promise<void>;
};
