<template>
    <n-form>
        <div class="demo-display">
            <n-steps v-model="form.value" :render-navigation="true" :layout="['prev', 'spacer', 'progress', 'next']">
                <n-steps-item name="account" label="Account" :before-close="checkName">
                    <n-form-item label="Name">
                        <n-input v-model="form.name" placeholder="Required before you go on" />
                    </n-form-item>
                </n-steps-item>
                <n-steps-item name="check" label="Check" :before-open="checkServer">
                    <p>The server accepted <strong>{{ form.name }}</strong>.</p>
                </n-steps-item>
                <n-steps-item name="done" label="Done">
                    <p>All set.</p>
                </n-steps-item>
                <template #progress="{ pending }">
                    <span v-if="pending">Checking the name…</span>
                </template>
            </n-steps>
            <h3>Value</h3>
            <code>{{ form.value }}</code>
        </div>
    </n-form>
</template>

<script>
export default {

    data()
    {
        return {
            form: {
                value: 'account', name: '',
            },
        };
    },

    methods: {

        checkName()
        {
            if ( this.form.name.trim() !== '' ) {
                return true;
            }

            this.Notify.make({ text: 'Enter a name first.' }, 'warning');

            return false;
        },

        checkServer()
        {
            return new Promise((resolve) => {
                setTimeout(() => resolve(true), 800);
            });
        },

    },

};
</script>