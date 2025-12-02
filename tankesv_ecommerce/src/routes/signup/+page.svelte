<script>
    import Navbar from "../../components/Navbar.svelte";
    import Footer from "../../components/Footer.svelte";
    import { goto } from '$app/navigation';

    let name = "";
    let last_name = "";
    let email = "";
    let password = "";
    let confirm = "";
    let showPassword = false;
    let accept = false;
    let loading = false;
    let error = "";

    async function onSubmit(event) {
        event.preventDefault();
        error = "";

        // validaciones simples en el front
        if (!accept) {
            error = "Debes aceptar los términos y condiciones.";
            return;
        }

        if (!password || password !== confirm) {
            error = "Las contraseñas no coinciden.";
            return;
        }

        loading = true;

        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name,
                    last_name,
                    email,
                    password,
                    password_confirmation: confirm
                })
            });

            const data = await res.json();

            if (!res.ok || !data.success) {
                error = data.error || 'Error al registrarte.';
                return;
            }

            const role = data.role;

            // Redirección por rol
            if (role === 'Admin') {
                goto('/admin');
            } else if (role === 'Customer') {
                goto('/customer');
            } else {
                goto('/catalog');
            }
        } catch (err) {
            error = err?.message || 'Error al registrarte.';
        } finally {
            loading = false;
        }
    }
</script>


<Navbar />
<main class="general-bg-style">

<div
    class="general-bg-style general-font-style min-h-screen flex items-center justify-center p-6"
>
    <div
        class="general-bg-style border-2 border-(--color-primary) w-full max-w-md rounded-2xl"
    >
        <div class="p-8 text-center">
            <div
                class="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[var(--color-primary-light)]"
            >
                <svg
                    viewBox="0 0 24 24"
                    class="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                >
                    <path
                        d="M12 3l9 6-9 6-9-6 9-6z"
                        class="text-(--color-primary)"
                    />
                    <path d="M3 12l9 6 9-6" class="opacity-60" />
                </svg>
            </div>

            <h1 class="mt-4 font-style-blue text-2xl">Crea tu cuenta</h1>
            <p class="mt-2 text-sm opacity-80">
                Regístrate para empezar a usar la plataforma.
            </p>
        </div>

        <form class="px-8 pb-8" on:submit={onSubmit}>
            {#if error}
                <div
                    class="mb-4 rounded-lg border border-red-200/40 bg-red-50 dark:bg-red-900/20 px-4 py-3 text-sm"
                >
                    {error}
                </div>
            {/if}

            <!-- Nombre -->
            <label class="block text-sm mb-2" for="name">Nombre completo</label>
            <input
                id="name"
                type="text"
                placeholder="Tu nombre"
                class="mb-4 w-full rounded-xl border border-black/10 dark:border-white/10 px-4 py-3 bg-transparent placeholder:opacity-60 focus:ring-2 ring-[var(--color-primary)] ring-offset-2 ring-offset-white dark:ring-offset-zinc-900 outline-none"
                bind:value={name}
                autocomplete="name"
            />

            <input
                id="last_name"
                type="text"
                placeholder="Tu apellido"
                class="mb-4 w-full rounded-xl border border-black/10 dark:border-white/10 px-4 py-3 bg-transparent placeholder:opacity-60 focus:ring-2 ring-[var(--color-primary)] ring-offset-2 ring-offset-white dark:ring-offset-zinc-900 outline-none"
                bind:value={last_name}
                autocomplete="name"
            />

            <!-- Email -->
            <label class="block text-sm mb-2" for="email"
                >Correo electrónico</label
            >
            <input
                id="email"
                type="email"
                placeholder="tucorreo@ejemplo.com"
                class="mb-4 w-full rounded-xl border border-black/10 dark:border-white/10 px-4 py-3 bg-transparent placeholder:opacity-60 focus:ring-2 ring-[var(--color-primary)] ring-offset-2 ring-offset-white dark:ring-offset-zinc-900 outline-none"
                bind:value={email}
                autocomplete="email"
            />

            <!-- Contraseña -->
            <label class="block text-sm mb-2" for="password">Contraseña</label>
            <div
                class="mb-4 flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/10 px-4 py-3 focus-within:ring-2 ring-[var(--color-primary)] ring-offset-2 ring-offset-white dark:ring-offset-zinc-900"
            >
                <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    class="w-full bg-transparent outline-none placeholder:opacity-60"
                    placeholder="••••••••"
                    bind:value={password}
                    autocomplete="new-password"
                />
            </div>

            <!-- Confirmar contraseña -->
            <label class="block text-sm mb-2" for="confirm"
                >Confirmar contraseña</label
            >
            <div
                class="mb-4 flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/10 px-4 py-3 focus-within:ring-2 ring-[var(--color-primary)] ring-offset-2 ring-offset-white dark:ring-offset-zinc-900"
            >
                <input
                    id="confirm"
                    type={showPassword ? "text" : "password"}
                    class="w-full bg-transparent outline-none placeholder:opacity-60"
                    placeholder="••••••••"
                    bind:value={confirm}
                    autocomplete="new-password"
                />
                <button
                    type="button"
                    class="text-xs underline opacity-80 hover:opacity-100"
                    on:click={() => (showPassword = !showPassword)}
                >
                    {showPassword ? "Ocultar" : "Mostrar"}
                </button>
            </div>

            <!-- Términos -->
            <div class="mb-6 flex items-center gap-2 text-sm">
                <input
                    type="checkbox"
                    bind:checked={accept}
                    class="accent-(--color-primary)"
                />
                <!-- svelte-ignore a11y_label_has_associated_control -->
                <label>
                    Acepto los
                    <a
                        href="/terms"
                        class="underline hover:opacity-100 opacity-80"
                        >términos y condiciones</a
                    >.
                </label>
            </div>

            <!-- Botón principal -->
            <button
                type="submit"
                class="w-full rounded-xl bg-(--color-primary) hover:bg-(--color-primary-dark) text-white py-3 font-medium transition disabled:opacity-60 disabled:cursor-not-allowed"
                disabled={loading}
            >
                {loading ? "Creando cuenta…" : "Registrarme"}
            </button>

            <div class="my-6 flex items-center gap-3 text-sm opacity-70">
                <div class="h-px flex-1 bg-black/10 dark:bg-white/10"></div>
                o
                <div class="h-px flex-1 bg-black/10 dark:bg-white/10"></div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                    type="button"
                    class="rounded-xl border border-black/10 dark:border-white/10 py-2.5 hover:bg-black/5 dark:hover:bg-white/5 transition"
                >
                    Registrarme con Google
                </button>
                <button
                    type="button"
                    class="rounded-xl border border-black/10 dark:border-white/10 py-2.5 hover:bg-black/5 dark:hover:bg-white/5 transition"
                >
                    Registrarme con GitHub
                </button>
            </div>

            <p class="mt-6 text-center text-sm opacity-80">
                ¿Ya tienes cuenta?
                <a href="/login" class="underline">Inicia sesión</a>
            </p>
        </form>
    </div>
</div>
<Footer />
</main>