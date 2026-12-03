<script>
    import toast, { Toaster } from 'svelte-french-toast'

    let username = $state('')
    let password = $state('')
    let loggedInAs = $state(null)

    async function login(event) {
        event.preventDefault()

        const response = await fetch('/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        })
        const result = await response.json()

        if (response.ok) {
            loggedInAs = result.username
            toast.success('Logged in!')
        } else {
            toast.error(result.message)
        }
    }

    async function logout() {
        await fetch('/auth/logout', { method: 'POST' })
        loggedInAs = null
        toast.success('Logged out')
    }
</script>

<Toaster />

{#if loggedInAs}
    <p>Logged in as {loggedInAs}</p>
    <button onclick={logout}>Log out</button>
{:else}
    <form onsubmit={login}>
        <input placeholder="Username" bind:value={username} />
        <input type="password" placeholder="Password" bind:value={password} />
        <button>Log in</button>
    </form>
{/if}