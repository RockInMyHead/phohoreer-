const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.iframe,
		C3.Plugins.Touch,
		C3.Plugins.Mouse,
		C3.Plugins.Keyboard,
		C3.Plugins.Browser
	];
};
self.C3_JsPropNameTable = [
	{iframe: 0},
	{Тач: 0},
	{Мышь: 0},
	{Клавиатура: 0},
	{Браузер: 0}
];

self.InstanceType = {
	iframe: class extends self.IIframeInstance {},
	Тач: class extends self.IInstance {},
	Мышь: class extends self.IInstance {},
	Клавиатура: class extends self.IInstance {},
	Браузер: class extends self.IInstance {}
}