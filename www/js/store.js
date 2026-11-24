/**
 * Created by delmarhager on 4/2/15.
 */

function initializeStore() {

	// Let's set a pretty high verbosity level, so that we see a lot of stuff
	// in the console (reassuring us that something is happening).
	CdvPurchase.store.verbosity = store.INFO;

	// We register a dummy product. It's ok, it shouldn't
	// prevent the store "ready" event from firing.
	CdvPurchase.store.register({
		id:    "com.example.app.memlok",
		alias: "100 coins",
		type:  CdvPurchase.store.CONSUMABLE
	});

	// When every goes as expected, it's time to celebrate!
	// The "ready" event should be welcomed with music and fireworks,
	// go ask your boss about it! (just in case)
	CdvPurchase.store.ready(function() {
		mlConsoleLog("\\o/ STORE READY \\o/");
	});

	// After we've done our setup, we tell the store to do
	// it's first refresh. Nothing will happen if we do not call store.refresh()
	mlConsoleLog('before store refresh');
	CdvPurchase.store.initialize();
}