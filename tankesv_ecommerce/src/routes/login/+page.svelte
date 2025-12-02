<script lang="js">
    import Navbar from "../../components/Navbar.svelte";
    import Footer from "../../components/Footer.svelte";
    import { goto } from '$app/navigation';
    import { onMount } from 'svelte';

    let email = "";
    let password = "";
    let showPassword = false;
    let remember = false;
    let loading = false;
    let error = "";

    onMount(() => {
        if (typeof localStorage !== 'undefined') {
            const savedEmail = localStorage.getItem('remember_email');
            if (savedEmail) {
                email = savedEmail;
                remember = true;
            }
        }
    });

    async function onSubmit(event) {
        event.preventDefault();
        error = "";
        loading = true;

        try {
            // Llamar al endpoint del servidor
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                error = data.error || 'Error al iniciar sesión';
                return;
            }

            // Manejar "recordar email"
            if (remember) {
                localStorage.setItem('remember_email', email);
            } else {
                localStorage.removeItem('remember_email');
            }

            // Redirigir según rol
            if (data.role === 'Admin') {
                goto('/admin');
            } else if (data.role === 'Customer') {
                goto('/customer');
            } else {
                goto('/catalog');
            }
        } catch (err) {
            error = 'Error de conexión';
        } finally {
            loading = false;
        }
    }
</script>

<Navbar />

<main class="general-bg-style">

<!-- Fondo -->
<div
    class="general-bg-style general-font-style flex items-center justify-center p-6"
>

    <!-- Tarjeta -->
    <div
        class="w-full max-w-md rounded-2xl border-2 border-(--color-primary) general-bg-style"
    >
        <!-- Encabezado -->
        <div class="p-8 text-center">
            <div
                class="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-(--color-primary-light)"
            >
                <!-- icono sencillo -->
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

            <h1 class="mt-4 font-style-blue text-2xl">Bienvenido</h1>
            <p class="mt-2 text-sm opacity-80">Inicia sesión para continuar.</p>
        </div>

        <!-- Formulario -->
        <form class="px-8 pb-8" on:submit={onSubmit}>
            {#if error}
                <div
                    class="mb-4 rounded-lg border border-red-200/40 bg-red-50 dark:bg-red-900/20 px-4 py-3 text-sm"
                >
                    {error}
                </div>
            {/if}

            <!-- Email -->
            <label class="block text-sm mb-2" for="email">Correo</label>
            <div
                class="mb-4 flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/10 px-4 py-3 focus-within:ring-2 ring-[var(--color-primary)] ring-offset-2 ring-offset-white dark:ring-offset-zinc-900"
            >
                <svg
                    viewBox="0 0 24 24"
                    class="w-5 h-5 opacity-60"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                >
                    <path d="M4 4h16v16H4z" />
                    <path d="M22 6l-10 7L2 6" />
                </svg>
                <input
                    id="email"
                    type="email"
                    class="w-full bg-transparent outline-none placeholder:opacity-60"
                    placeholder="tucorreo@ejemplo.com"
                    bind:value={email}
                    autocomplete="email"
                />
            </div>

            <!-- Password -->
            <label class="block text-sm mb-2" for="password">Contraseña</label>
            <div
                class="mb-3 flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/10 px-4 py-3 focus-within:ring-2 ring-[var(--color-primary)] ring-offset-2 ring-offset-white dark:ring-offset-zinc-900"
            >
                <svg
                    viewBox="0 0 24 24"
                    class="w-5 h-5 opacity-60"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                >
                    <rect x="3" y="11" width="18" height="10" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    class="w-full bg-transparent outline-none placeholder:opacity-60"
                    placeholder="••••••••"
                    bind:value={password}
                    autocomplete="current-password"
                />
                <button
                    type="button"
                    class="text-xs underline opacity-80 hover:opacity-100"
                    on:click={() => (showPassword = !showPassword)}
                    aria-label={showPassword
                        ? "Ocultar contraseña"
                        : "Mostrar contraseña"}
                >
                    {showPassword ? "Ocultar" : "Mostrar"}
                </button>
            </div>

            <!-- Opciones -->
            <div class="mb-6 flex items-center justify-between">
                <label class="flex items-center gap-2 text-sm">
                    <input
                        type="checkbox"
                        bind:checked={remember}
                        class="accent-(--color-primary)"
                    />
                    Recuérdame
                </label>
                <a
                    href="/forgot"
                    class="text-sm underline hover:opacity-100 opacity-80"
                    >¿Olvidaste tu contraseña?</a
                >
            </div>

            <!-- Botón -->
            <button
                type="submit"
                class="w-full rounded-xl bg-(--color-primary) hover:bg-(--color-primary-dark) text-white py-3 font-medium transition disabled:opacity-60 disabled:cursor-not-allowed"
                disabled={loading}
            >
                {loading ? "Ingresando…" : "Iniciar sesión"}
            </button>

            <!-- División -->
            <div class="my-6 flex items-center gap-3 text-sm opacity-70">
                <div class="h-px flex-1 bg-black/10 dark:bg-white/10"></div>
                o
                <div class="h-px flex-1 bg-black/10 dark:bg-white/10"></div>
            </div>

            <!-- Botones sociales (opcionales) -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                    type="button"
                    class="rounded-xl border border-black/10 dark:border-white/10 py-2.5 hover:bg-black/5 dark:hover:bg-white/5 transition"
                >
                    Continuar con Google
                </button>
                <button
                    type="button"
                    class="rounded-xl border border-black/10 dark:border-white/10 py-2.5 hover:bg-black/5 dark:hover:bg-white/5 transition"
                >
                    Continuar con GitHub
                </button>
            </div>

            <!-- CTA secundaria -->
            <p class="mt-6 text-center text-sm opacity-80">
                ¿No tienes cuenta?
                <a href="/register" class="underline">Crea una aquí</a>
            </p>
        </form>
    </div>
</div>

<Footer />

</main>
