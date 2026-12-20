document.addEventListener('keydown', (event) => {
	if (event.defaultPrevented || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
	// Leave keys alone while typing or playing.
	const target = event.target as HTMLElement;
	if (target.isContentEditable || target.closest('input, textarea, select, [data-toy-stage]')) return;
	if (document.fullscreenElement) return;

	const key = event.key.toLowerCase();
	const link = document.querySelector<HTMLAnchorElement>(`a[data-hotkey="${key}"]`);
	if (link) location.assign(link.href);
	else if (key === 'q') location.assign(document.querySelector<HTMLAnchorElement>('.brand')?.href ?? location.origin);
	else if (key === 'b') history.back();
});
