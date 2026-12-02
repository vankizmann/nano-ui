<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Outer">
                <n-switch v-model="outer">Show the outer loader</n-switch>
            </n-form-item>
            <n-form-item label="Inner">
                <n-switch v-model="inner">Show the inner loader</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-loader :visible="outer" class="demo-box demo-grow" style="padding: 24px">
                    <p>This content belongs to the outer loader.</p>
                    <n-loader :visible="inner" class="demo-box" style="padding: 24px">
                        <p>This content belongs to the inner loader.</p>
                    </n-loader>
                </n-loader>
            </div>
        </div>
    </n-form>
</template>

<script>
export default {

    data()
    {
        return {
            outer: false,
            inner: true,
        };
    },

};
</script>